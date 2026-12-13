import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "./client";
import { queryKeys } from "./queryKeys";
import type { LikeState, PostDetail } from "./types";

/**
 * Like or unlike a post (`mutate(true)` likes). Optimistic: the post page updates at once and
 * rolls back if the call fails. Calls for one post run one after another (`scope`), so fast
 * clicking can't let an older answer overwrite a newer one.
 */
export const useToggleLike = (slug: string) => {
    const queryClient = useQueryClient();
    const detailKey = queryKeys.posts.detail(slug);

    return useMutation({
        scope: { id: `like:${slug}` },
        mutationFn: (like: boolean) =>
            apiFetch<LikeState>(`/posts/${encodeURIComponent(slug)}/like`, {
                method: like ? "PUT" : "DELETE",
            }),
        onMutate: async (like) => {
            await queryClient.cancelQueries({ queryKey: detailKey });
            const previous = queryClient.getQueryData<PostDetail>(detailKey);
            if (previous && previous.likedByMe !== like) {
                queryClient.setQueryData<PostDetail>(detailKey, {
                    ...previous,
                    likedByMe: like,
                    likeCount: Math.max(0, previous.likeCount + (like ? 1 : -1)),
                });
            }
            return { previous };
        },
        onError: (_error, _like, context) => {
            if (context?.previous) {
                queryClient.setQueryData(detailKey, context.previous);
            }
        },
        onSuccess: (state) => {
            queryClient.setQueryData<PostDetail>(detailKey, (post) =>
                post ? { ...post, likeCount: state.likeCount, likedByMe: state.likedByMe } : post,
            );
        },
        onSettled: () => {
            // Cards in the lists show the count too; refresh them next time they're shown.
            void queryClient.invalidateQueries({ queryKey: ["posts", "list"] });
        },
    });
};
