import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { apiFetch, toQueryString } from "./client";
import { queryKeys } from "./queryKeys";
import type { Paged, PostDetail, PostListParams, PostSummary } from "./types";

export const DEFAULT_PAGE_SIZE = 12;

/** The page after `last`, or `undefined` when every item is loaded. Shared by infinite lists. */
export const nextPageOf = <T>(last: Paged<T>): number | undefined =>
    last.page * last.pageSize < last.totalCount ? last.page + 1 : undefined;

export const fetchPosts = (params: PostListParams, page: number) =>
    apiFetch<Paged<PostSummary>>(
        `/posts${toQueryString({
            page,
            pageSize: params.pageSize ?? DEFAULT_PAGE_SIZE,
            tag: params.tag,
            author: params.author,
        })}`,
    );

export const fetchPost = (slug: string) =>
    apiFetch<PostDetail>(`/posts/${encodeURIComponent(slug)}`);

/** Published posts, newest first, a page at a time ("Load more"). */
export const usePostList = (params: PostListParams) =>
    useInfiniteQuery({
        queryKey: queryKeys.posts.list(params),
        queryFn: ({ pageParam }) => fetchPosts(params, pageParam),
        initialPageParam: 1,
        getNextPageParam: nextPageOf,
    });

/** One published post. */
export const usePost = (slug: string) =>
    useQuery({
        queryKey: queryKeys.posts.detail(slug),
        queryFn: () => fetchPost(slug),
    });
