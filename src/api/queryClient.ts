import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import { isApiError, isSessionLost } from "./client";
import { queryKeys } from "./queryKeys";

// When any call finds the session gone, mark the user as signed out. The header switches to
// its signed-out state and guarded pages redirect to sign-in.
const handleError = (error: unknown) => {
    if (isSessionLost(error)) {
        queryClient.setQueryData(queryKeys.session, null);
    }
};

export const queryClient = new QueryClient({
    queryCache: new QueryCache({ onError: handleError }),
    mutationCache: new MutationCache({ onError: handleError }),
    defaultOptions: {
        queries: {
            staleTime: 30_000,
            refetchOnWindowFocus: false,
            // A 4xx won't change on retry; network errors and 5xx get two more tries.
            retry: (failureCount, error) =>
                !(isApiError(error) && error.status >= 400 && error.status < 500) &&
                failureCount < 2,
        },
        mutations: {
            retry: false,
        },
    },
});
