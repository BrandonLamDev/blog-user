// TypeScript mirrors of blog-api's public DTOs (blog-api/src/Contracts/Responses.cs and
// Requests.cs). JSON is camelCase, enums are lowercase strings, and dates are ISO 8601 strings.
// Keep these in step with blog-api by hand.

export type UserRole = "reader" | "author" | "admin";

export type Paged<T> = {
    items: T[];
    page: number;
    pageSize: number;
    totalCount: number;
};

export type SessionUser = {
    id: string;
    email: string;
    username: string;
    displayName: string;
    role: UserRole;
    avatarUrl: string | null;
};

export type UsernameAvailability = {
    available: boolean;
    reason: "invalid" | "reserved" | "taken" | null;
};

export type Author = {
    id: string;
    username: string;
    displayName: string;
    avatarUrl: string | null;
};

export type AuthorProfile = {
    id: string;
    username: string;
    displayName: string;
    bio: string | null;
    avatarUrl: string | null;
    publishedPostCount: number;
};

export type Tag = {
    name: string;
    slug: string;
};

export type TagListItem = {
    id: string;
    name: string;
    slug: string;
    publishedPostCount: number;
};

export type PostSummary = {
    id: string;
    slug: string;
    title: string;
    excerpt: string | null;
    coverImageUrl: string | null;
    publishedAt: string | null;
    author: Author;
    tags: Tag[];
    likeCount: number;
    commentCount: number;
};

export type PostDetail = PostSummary & {
    contentMarkdown: string;
    /** `null` when nobody is signed in. */
    likedByMe: boolean | null;
};

export type MyProfile = {
    id: string;
    email: string;
    username: string;
    displayName: string;
    role: UserRole;
    bio: string | null;
    avatarUrl: string | null;
    createdAt: string;
};

export type LikeState = {
    likeCount: number;
    likedByMe: boolean;
};

export type Comment = {
    id: string;
    body: string;
    createdAt: string;
    editedAt: string | null;
    /** Only ever true on the signed-in user's own comments. */
    isHidden: boolean;
    canEdit: boolean;
    canDelete: boolean;
    author: Author;
};

// Request bodies.

export type RegisterRequest = {
    email: string;
    username: string;
    password: string;
    displayName?: string;
};

export type LoginRequest = {
    email: string;
    password: string;
};

export type UpdateMeRequest = {
    username: string;
    displayName?: string | null;
    bio?: string | null;
    avatarUrl?: string | null;
};

export type ChangePasswordRequest = {
    currentPassword: string;
    newPassword: string;
};

export type CommentRequest = {
    body: string;
};

// Query parameters.

export type PostListParams = {
    tag?: string;
    author?: string;
    pageSize?: number;
};
