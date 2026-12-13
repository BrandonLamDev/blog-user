import {
    Badge,
    Box,
    CardContent,
    CardMedia,
    Chip,
    Grid,
    Card as MaterialCard,
    Typography,
} from "@mui/material";
import { ChatBubbleOutlineOutlined, FavoriteOutlined } from "@mui/icons-material";
import { useIntl } from "react-intl";
import { Link } from "./Link";
import type { PostSummary } from "../api";
import { formatDate } from "../util/date";
import { theme } from "../theme/util";

export type CardType = {
    post: PostSummary;
};

const stylingClass = {
    card: {
        height: "100%",
        display: "flex",
        flexDirection: "column",
    },
    media: {
        height: 140,
    },
    mediaFallback: {
        height: 140,
        backgroundSize: "contain",
        backgroundColor: "grey.100",
    },
    content: {
        flexGrow: 1,
    },
    title: {
        marginTop: theme.marginSm,
    },
    excerpt: {
        display: "-webkit-box",
        WebkitLineClamp: 3,
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
        color: "text.secondary",
    },
    tags: {
        display: "flex",
        flexWrap: "wrap",
        gap: theme.marginXs,
        marginTop: theme.marginSm,
    },
};

/** A post in a list. The whole card links to the post page. */
export const Card = ({ post }: CardType) => {
    const intl = useIntl();

    return (
        <Link to={`/post/${post.slug}`}>
            <MaterialCard sx={stylingClass.card}>
                {post.coverImageUrl ? (
                    <CardMedia
                        sx={stylingClass.media}
                        image={post.coverImageUrl}
                        title={post.title}
                    />
                ) : (
                    <CardMedia
                        sx={stylingClass.mediaFallback}
                        image="/img/logo.png"
                        title={post.title}
                    />
                )}
                <CardContent sx={stylingClass.content}>
                    <Grid container>
                        <Grid size={8}>
                            <Typography variant="caption">
                                {formatDate(intl, post.publishedAt)}
                            </Typography>
                        </Grid>
                        <Grid size={2}>
                            <Badge
                                badgeContent={post.likeCount}
                                color="info"
                                max={999}
                                aria-label={intl.formatMessage(
                                    { id: "post_like_count" },
                                    { count: post.likeCount },
                                )}
                            >
                                <FavoriteOutlined />
                            </Badge>
                        </Grid>
                        <Grid size={2}>
                            <Badge
                                badgeContent={post.commentCount}
                                color="info"
                                max={999}
                                aria-label={intl.formatMessage(
                                    { id: "post_comment_count" },
                                    { count: post.commentCount },
                                )}
                            >
                                <ChatBubbleOutlineOutlined />
                            </Badge>
                        </Grid>
                    </Grid>
                    <Typography variant="h5" component="h2" sx={stylingClass.title}>
                        {post.title}
                    </Typography>
                    {post.excerpt && (
                        <Typography variant="body2" sx={stylingClass.excerpt}>
                            {post.excerpt}
                        </Typography>
                    )}
                    {post.tags.length > 0 && (
                        <Box sx={stylingClass.tags}>
                            {post.tags.map((tag) => (
                                <Chip key={tag.slug} label={tag.name} size="small" />
                            ))}
                        </Box>
                    )}
                </CardContent>
            </MaterialCard>
        </Link>
    );
};
