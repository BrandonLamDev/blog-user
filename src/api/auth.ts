import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch, isApiError, toQueryString } from "./client";
import { queryKeys } from "./queryKeys";
import type {
    LoginRequest,
    RegisterRequest,
    SessionUser,
    UsernameAvailability,
} from "./types";

/** The signed-in user, or `null` when signed out (blog-api answers 401). */
export const fetchSession = async (): Promise<SessionUser | null> => {
    try {
        return await apiFetch<SessionUser>("/auth/me");
    } catch (error) {
        if (isApiError(error) && error.status === 401) {
            return null;
        }
        throw error;
    }
};

/**
 * Who is signed in. `data` is `undefined` while loading, `null` when signed out. Any call that
 * finds the session gone also sets this to `null` (see queryClient.ts).
 */
export const useSession = () =>
    useQuery({
        queryKey: queryKeys.session,
        queryFn: fetchSession,
        staleTime: 5 * 60_000,
    });

/** Refreshes what depends on who is signed in (`likedByMe`, comment `canEdit`/`canDelete`). */
const useResetPersonalisedData = () => {
    const queryClient = useQueryClient();
    return () => {
        queryClient.removeQueries({ queryKey: queryKeys.me });
        void queryClient.invalidateQueries({ queryKey: queryKeys.posts.all });
    };
};

export const useLogin = () => {
    const queryClient = useQueryClient();
    const reset = useResetPersonalisedData();
    return useMutation({
        mutationFn: (request: LoginRequest) =>
            apiFetch<SessionUser>("/auth/login", { method: "POST", body: request }),
        onSuccess: (user) => {
            queryClient.setQueryData(queryKeys.session, user);
            reset();
        },
    });
};

export const useRegister = () => {
    const queryClient = useQueryClient();
    const reset = useResetPersonalisedData();
    return useMutation({
        mutationFn: (request: RegisterRequest) =>
            apiFetch<SessionUser>("/auth/register", { method: "POST", body: request }),
        onSuccess: (user) => {
            queryClient.setQueryData(queryKeys.session, user);
            reset();
        },
    });
};

export const useLogout = () => {
    const queryClient = useQueryClient();
    const reset = useResetPersonalisedData();
    return useMutation({
        mutationFn: () => apiFetch<void>("/auth/logout", { method: "POST" }),
        // Clear the local session even if the call failed: the user asked to be signed out.
        onSettled: () => {
            queryClient.setQueryData(queryKeys.session, null);
            reset();
        },
    });
};

/**
 * Live username check for the sign-up and profile forms. Pass an already-debounced value, and
 * `enabled: false` until it passes the client-side format check.
 */
export const useUsernameAvailability = (username: string, enabled: boolean) =>
    useQuery({
        queryKey: queryKeys.usernameAvailable(username),
        queryFn: () =>
            apiFetch<UsernameAvailability>(
                `/auth/username-available${toQueryString({ username })}`,
            ),
        enabled,
        staleTime: 30_000,
        retry: false,
    });
