import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "./client";
import { queryKeys } from "./queryKeys";
import type { TagListItem } from "./types";

export const fetchTags = () => apiFetch<TagListItem[]>("/tags");

/** Every tag with its count of published posts. Tags change rarely, so cache them longer. */
export const useTags = () =>
    useQuery({
        queryKey: queryKeys.tags,
        queryFn: fetchTags,
        staleTime: 5 * 60_000,
    });
