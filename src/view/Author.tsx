import { Box, Paper, Skeleton, Stack, Typography } from "@mui/material";
import { useIntl } from "react-intl";
import { useParams } from "react-router-dom";
import { useAuthor } from "../api";
import { PageTitle, PostGrid, QueryState, UserAvatar } from "../components";
import { theme } from "../theme/util";

const stylingClass = {
    profile: {
        padding: theme.paddingLg,
        marginBottom: theme.marginLg,
    },
    header: {
        alignItems: "center",
    },
    meta: {
        color: "text.secondary",
    },
    bio: {
        marginTop: theme.marginMd,
        whiteSpace: "pre-line",
    },
    grow: {
        flexGrow: 1,
    },
    skeletonName: {
        fontSize: "2rem",
    },
    postsHeading: {
        marginBottom: theme.marginMd,
    },
};

const AuthorSkeleton = () => (
    <Paper sx={stylingClass.profile}>
        <Stack direction="row" spacing={2} sx={stylingClass.header}>
            <Skeleton variant="circular" width={72} height={72} />
            <Box sx={stylingClass.grow}>
                <Skeleton variant="text" width="40%" sx={stylingClass.skeletonName} />
                <Skeleton variant="text" width="20%" />
            </Box>
        </Stack>
    </Paper>
);

export const Author = () => {
    const intl = useIntl();
    const { id = "" } = useParams();
    const query = useAuthor(id);
    const author = query.data;

    return (
        <QueryState
            isPending={query.isPending}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            loading={<AuthorSkeleton />}
        >
            {author && (
                <>
                    <PageTitle title={author.displayName} description={author.bio ?? undefined} />
                    <Paper sx={stylingClass.profile}>
                        <Stack direction="row" spacing={2} sx={stylingClass.header}>
                            <UserAvatar
                                displayName={author.displayName}
                                avatarUrl={author.avatarUrl}
                                size={72}
                            />
                            <Box>
                                <Typography variant="h4" component="h1">
                                    {author.displayName}
                                </Typography>
                                <Typography variant="body2" sx={stylingClass.meta}>
                                    {`@${author.username} · `}
                                    {intl.formatMessage(
                                        { id: "author_post_count" },
                                        { count: author.publishedPostCount },
                                    )}
                                </Typography>
                            </Box>
                        </Stack>
                        {author.bio && (
                            <Typography variant="body1" sx={stylingClass.bio}>
                                {author.bio}
                            </Typography>
                        )}
                    </Paper>
                    <Typography variant="h5" component="h2" sx={stylingClass.postsHeading}>
                        {intl.formatMessage({ id: "author_posts_heading" })}
                    </Typography>
                    <PostGrid author={author.id} emptyMessageId="author_posts_empty" />
                </>
            )}
        </QueryState>
    );
};
