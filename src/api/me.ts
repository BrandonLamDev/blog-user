import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "./client";
import { queryKeys } from "./queryKeys";
import type { ChangePasswordRequest, MyProfile, SessionUser, UpdateMeRequest } from "./types";

/** The signed-in user's own profile (includes bio and the join date). */
export const useMyProfile = () =>
    useQuery({
        queryKey: queryKeys.me,
        queryFn: () => apiFetch<MyProfile>("/me"),
    });

export const useUpdateMe = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (request: UpdateMeRequest) =>
            apiFetch<MyProfile>("/me", { method: "PUT", body: request }),
        onSuccess: (profile) => {
            queryClient.setQueryData(queryKeys.me, profile);
            // Keep the header (session) in step with the new name and avatar.
            queryClient.setQueryData<SessionUser | null>(queryKeys.session, (session) =>
                session
                    ? {
                          ...session,
                          username: profile.username,
                          displayName: profile.displayName,
                          avatarUrl: profile.avatarUrl,
                      }
                    : session,
            );
            // Author names and avatars appear on posts and comments.
            void queryClient.invalidateQueries({ queryKey: queryKeys.posts.all });
            void queryClient.invalidateQueries({ queryKey: ["authors"] });
        },
    });
};

export const useChangePassword = () =>
    useMutation({
        mutationFn: (request: ChangePasswordRequest) =>
            apiFetch<void>("/me/password", { method: "PUT", body: request }),
    });
