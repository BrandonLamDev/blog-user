import type { PostListParams } from "./types";

// Every TanStack Query key in one place, so invalidation stays consistent. Keys are nested:
// invalidating `queryKeys.posts.all` also refreshes every list and detail under it.
export const queryKeys = {
    session: ["session"] as const,
    me: ["me"] as const,
    tags: ["tags"] as const,
    posts: {
        all: ["posts"] as const,
        list: (params: PostListParams) => ["posts", "list", params] as const,
        detail: (slug: string) => ["posts", "detail", slug] as const,
        comments: (slug: string) => ["posts", "comments", slug] as const,
    },
    authors: {
        detail: (id: string) => ["authors", id] as const,
    },
    usernameAvailable: (username: string) => ["username-available", username] as const,
};
