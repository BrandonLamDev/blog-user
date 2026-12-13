import {
    type InfiniteData,
    type QueryClient,
    useInfiniteQuery,
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";
import { apiFetch, isApiError, toQueryString } from "./client";
import { nextPageOf } from "./posts";
import { queryKeys } from "./queryKeys";
import type { Comment, CommentRequest, Paged, PostDetail } from "./types";

export const COMMENTS_PAGE_SIZE = 20;

type CommentPages = InfiniteData<Paged<Comment>>;

/** A post's comments, oldest first, a page at a time ("Load more"). */
export const useComments = (slug: string) =>
    useInfiniteQuery({
        queryKey: queryKeys.posts.comments(slug),
        queryFn: ({ pageParam }) =>
            apiFetch<Paged<Comment>>(
                `/posts/${encodeURIComponent(slug)}/comments${toQueryString({
                    page: pageParam,
                    pageSize: COMMENTS_PAGE_SIZE,
                })}`,
            ),
        initialPageParam: 1,
        getNextPageParam: nextPageOf,
    });

/** Every loaded comment, in order, without duplicates (a new comment can show up twice). */
export const flattenComments = (data: CommentPages | undefined): Comment[] => {
    const seen = new Set<string>();
    return (data?.pages ?? [])
        .flatMap((page) => page.items)
        .filter((comment) => (seen.has(comment.id) ? false : (seen.add(comment.id), true)));
};

const adjustCommentCount = (queryClient: QueryClient, slug: string, delta: number) => {
    queryClient.setQueryData<PostDetail>(queryKeys.posts.detail(slug), (post) =>
        post ? { ...post, commentCount: Math.max(0, post.commentCount + delta) } : post,
    );
    void queryClient.invalidateQueries({ queryKey: ["posts", "list"] });
};

/** Post a comment. It's added to the end of the loaded list straight away. */
export const useCreateComment = (slug: string) => {
    const queryClient = useQueryClient();
    const key = queryKeys.posts.comments(slug);
    return useMutation({
        mutationFn: (request: CommentRequest) =>
            apiFetch<Comment>(`/posts/${encodeURIComponent(slug)}/comments`, {
                method: "POST",
                body: request,
            }),
        onSuccess: (comment) => {
            queryClient.setQueryData<CommentPages>(key, (data) => {
                if (!data || data.pages.length === 0) {
                    return data;
                }
                const pages = data.pages.map((page) => ({
                    ...page,
                    totalCount: page.totalCount + 1,
                }));
                const last = pages[pages.length - 1];
                pages[pages.length - 1] = { ...last, items: [...last.items, comment] };
                return { ...data, pages };
            });
            adjustCommentCount(queryClient, slug, 1);
        },
    });
};

/** A 409 means someone else changed the comment (a moderator hid it): reload the list. */
const refetchOnConflict = (queryClient: QueryClient, slug: string, error: unknown) => {
    if (isApiError(error) && (error.status === 409 || error.status === 404)) {
        void queryClient.invalidateQueries({ queryKey: queryKeys.posts.comments(slug) });
    }
};

/** Edit your own comment. */
export const useEditComment = (slug: string) => {
    const queryClient = useQueryClient();
    const key = queryKeys.posts.comments(slug);
    return useMutation({
        mutationFn: ({ id, body }: { id: string; body: string }) =>
            apiFetch<Comment>(`/comments/${encodeURIComponent(id)}`, {
                method: "PUT",
                body: { body } satisfies CommentRequest,
            }),
        onSuccess: (updated) => {
            queryClient.setQueryData<CommentPages>(key, (data) =>
                data
                    ? {
                          ...data,
                          pages: data.pages.map((page) => ({
                              ...page,
                              items: page.items.map((comment) =>
                                  comment.id === updated.id ? updated : comment,
                              ),
                          })),
                      }
                    : data,
            );
        },
        onError: (error) => refetchOnConflict(queryClient, slug, error),
    });
};

/** Delete your own comment (Admins: any). */
export const useDeleteComment = (slug: string) => {
    const queryClient = useQueryClient();
    const key = queryKeys.posts.comments(slug);
    return useMutation({
        mutationFn: (comment: Comment) =>
            apiFetch<void>(`/comments/${encodeURIComponent(comment.id)}`, { method: "DELETE" }),
        onSuccess: (_result, deleted) => {
            const data = queryClient.getQueryData<CommentPages>(key);
            const hasMore = data ? nextPageOf(data.pages[data.pages.length - 1]) !== undefined : false;
            if (hasMore) {
                // Removing one shifts the later pages; reload so "Load more" doesn't skip one.
                void queryClient.invalidateQueries({ queryKey: key });
            } else {
                queryClient.setQueryData<CommentPages>(key, (current) =>
                    current
                        ? {
                              ...current,
                              pages: current.pages.map((page) => ({
                                  ...page,
                                  totalCount: Math.max(0, page.totalCount - 1),
                                  items: page.items.filter((comment) => comment.id !== deleted.id),
                              })),
                          }
                        : current,
                );
            }
            // Hidden comments aren't counted on the post.
            if (!deleted.isHidden) {
                adjustCommentCount(queryClient, slug, -1);
            }
        },
        onError: (error) => refetchOnConflict(queryClient, slug, error),
    });
};
