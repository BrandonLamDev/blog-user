import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "./client";
import { queryKeys } from "./queryKeys";
import type { AuthorProfile } from "./types";

export const fetchAuthor = (id: string) =>
    apiFetch<AuthorProfile>(`/authors/${encodeURIComponent(id)}`);

/** A public author profile. */
export const useAuthor = (id: string) =>
    useQuery({
        queryKey: queryKeys.authors.detail(id),
        queryFn: () => fetchAuthor(id),
    });
