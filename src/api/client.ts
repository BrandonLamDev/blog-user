// The one place that talks HTTP to blog-api. Views use the hooks in src/api/, never fetch.

const apiBaseUrl = `${(import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "")}/v1`;

/** Field errors from ProblemDetails `errors`, keyed by camelCase request field. */
export type FieldErrors = Record<string, string[]>;

/**
 * A failed call. `code` is blog-api's stable snake_case code (`invalid_credentials`,
 * `post_not_found`, ...), or `network_error` when the API couldn't be reached at all.
 */
export class ApiError extends Error {
    readonly status: number;
    readonly code: string;
    readonly fieldErrors: FieldErrors;
    /** Seconds from `Retry-After` on a 429, when the browser is allowed to read it. */
    readonly retryAfterSeconds: number | null;

    constructor(options: {
        status: number;
        code: string;
        title?: string;
        fieldErrors?: FieldErrors;
        retryAfterSeconds?: number | null;
    }) {
        super(options.title ?? options.code);
        this.name = "ApiError";
        this.status = options.status;
        this.code = options.code;
        this.fieldErrors = options.fieldErrors ?? {};
        this.retryAfterSeconds = options.retryAfterSeconds ?? null;
    }
}

export const isApiError = (error: unknown): error is ApiError =>
    error instanceof ApiError;

/** True when the error means the session is gone (expired, signed out elsewhere, deactivated). */
export const isSessionLost = (error: unknown): boolean =>
    isApiError(error) &&
    error.status === 401 &&
    (error.code === "not_signed_in" || error.code === "actor_required");

type QueryValue = string | number | boolean | null | undefined;

/** Builds `?a=1&b=2`, leaving out empty values. */
export const toQueryString = (params: Record<string, QueryValue>): string => {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
            search.set(key, String(value));
        }
    });
    const query = search.toString();
    return query ? `?${query}` : "";
};

type ProblemDetails = {
    status?: number;
    title?: string;
    code?: string;
    errors?: FieldErrors;
};

const toApiError = async (response: Response): Promise<ApiError> => {
    let problem: ProblemDetails = {};
    try {
        problem = (await response.json()) as ProblemDetails;
    } catch {
        // Not JSON (a proxy error page, for example): fall back to the status alone.
    }
    const retryAfter = Number(response.headers.get("Retry-After"));
    return new ApiError({
        status: response.status,
        code: problem.code ?? `http_${response.status}`,
        title: problem.title,
        fieldErrors: problem.errors,
        retryAfterSeconds: Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter : null,
    });
};

type ApiFetchOptions = Omit<RequestInit, "body"> & {
    /** Sent as JSON. */
    body?: unknown;
};

/**
 * Calls `<VITE_API_URL>/v1<path>` with the session cookie and returns the parsed JSON
 * (`undefined` for 204). Throws `ApiError` for any non-2xx answer or a network failure.
 */
export const apiFetch = async <T>(path: string, options: ApiFetchOptions = {}): Promise<T> => {
    const { body, headers, ...rest } = options;
    let response: Response;
    try {
        response = await fetch(`${apiBaseUrl}${path}`, {
            ...rest,
            credentials: "include",
            headers: {
                Accept: "application/json",
                ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
                ...headers,
            },
            body: body !== undefined ? JSON.stringify(body) : undefined,
        });
    } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
            throw error;
        }
        throw new ApiError({ status: 0, code: "network_error" });
    }

    if (!response.ok) {
        throw await toApiError(response);
    }
    if (response.status === 204) {
        return undefined as T;
    }
    return (await response.json()) as T;
};
