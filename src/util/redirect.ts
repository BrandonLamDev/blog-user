/**
 * The `next` page to return to after signing in, if it's safe: only same-site paths, so a link
 * like `/login?next=https://evil.example` can't send the user off-site.
 */
export const safeNext = (next: string | null | undefined, fallback = "/"): string =>
    next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\")
        ? next
        : fallback;

/** `/login?next=<current page>`, for links and redirects to sign-in. */
export const loginPathFor = (currentPath: string): string =>
    `/login?next=${encodeURIComponent(currentPath)}`;
