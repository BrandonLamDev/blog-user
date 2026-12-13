import { useState } from "react";
import { Box, Chip, Divider, Skeleton, Snackbar, Stack, Typography } from "@mui/material";
import { useIntl } from "react-intl";
import { useParams } from "react-router-dom";
import { usePost } from "../api";
import {
    CommentSection,
    LikeButton,
    Link,
    Markdown,
    PageTitle,
    QueryState,
    UserAvatar,
} from "../components";
import { theme } from "../theme/util";
import { formatDate } from "../util/date";
import { getErrorMessage } from "../util/errors";

const stylingClass = {
    article: {
        marginBottom: theme.marginXl,
    },
    cover: {
        display: "block",
        width: "100%",
        maxHeight: 400,
        objectFit: "cover",
        borderRadius: 1,
        marginBottom: theme.marginLg,
    },
    title: {
        marginBottom: theme.marginMd,
        overflowWrap: "anywhere",
    },
    byline: {
        alignItems: "center",
        marginBottom: theme.marginMd,
    },
    meta: {
        color: "text.secondary",
    },
    tags: {
        flexWrap: "wrap",
        gap: theme.marginXs,
        marginBottom: theme.marginLg,
    },
    divider: {
        marginTop: theme.marginLg,
        marginBottom: theme.marginMd,
    },
    skeletonTitle: {
        fontSize: "3rem",
    },
    skeletonCover: {
        height: 300,
        marginBottom: theme.marginLg,
    },
};

const PostSkeleton = () => (
    <Box>
        <Skeleton variant="rounded" sx={stylingClass.skeletonCover} />
        <Skeleton variant="text" sx={stylingClass.skeletonTitle} />
        <Skeleton variant="text" width="40%" />
        <Skeleton variant="text" />
        <Skeleton variant="text" />
        <Skeleton variant="text" width="80%" />
    </Box>
);

export const Post = () => {
    const intl = useIntl();
    const { slug = "" } = useParams();
    const query = usePost(slug);
    const post = query.data;
    const [likeError, setLikeError] = useState<string | null>(null);

    return (
        <QueryState
            isPending={query.isPending}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            loading={<PostSkeleton />}
        >
            {post && (
                <Box component="article" sx={stylingClass.article}>
                    <PageTitle title={post.title} description={post.excerpt ?? undefined} />
                    {post.coverImageUrl && (
                        <Box
                            component="img"
                            src={post.coverImageUrl}
                            alt=""
                            sx={stylingClass.cover}
                        />
                    )}
                    <Typography variant="h3" component="h1" sx={stylingClass.title}>
                        {post.title}
                    </Typography>
                    <Stack direction="row" spacing={1.5} sx={stylingClass.byline}>
                        <UserAvatar
                            displayName={post.author.displayName}
                            avatarUrl={post.author.avatarUrl}
                        />
                        <Box>
                            <Link to={`/author/${post.author.id}`}>
                                <Typography variant="subtitle1">
                                    {post.author.displayName}
                                </Typography>
                            </Link>
                            <Typography variant="caption" sx={stylingClass.meta}>
                                {formatDate(intl, post.publishedAt)}
                            </Typography>
                        </Box>
                    </Stack>
                    {post.tags.length > 0 && (
                        <Stack direction="row" sx={stylingClass.tags}>
                            {post.tags.map((tag) => (
                                <Link key={tag.slug} to={`/?tag=${encodeURIComponent(tag.slug)}`}>
                                    <Chip label={tag.name} size="small" clickable />
                                </Link>
                            ))}
                        </Stack>
                    )}
                    <Markdown content={post.contentMarkdown} />
                    <Divider sx={stylingClass.divider} />
                    <LikeButton
                        post={post}
                        onError={(error) => setLikeError(getErrorMessage(intl, error))}
                    />
                    <CommentSection slug={post.slug} commentCount={post.commentCount} />
                    <Snackbar
                        open={likeError !== null}
                        autoHideDuration={5000}
                        onClose={() => setLikeError(null)}
                        message={likeError}
                    />
                </Box>
            )}
        </QueryState>
    );
};
