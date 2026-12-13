import { Box, Typography } from "@mui/material";
import { useIntl } from "react-intl";
import { flattenComments, useComments } from "../api";
import { theme } from "../theme/util";
import { CommentComposer } from "./CommentComposer";
import { CommentItem } from "./CommentItem";
import { LoadMoreButton } from "./LoadMoreButton";
import { QueryState } from "./QueryState";

export type CommentSectionType = {
    slug: string;
    /** The post's visible-comment count, for the heading. */
    commentCount: number;
};

const stylingClass = {
    section: {
        marginTop: theme.marginXl,
    },
    list: {
        listStyle: "none",
        margin: 0,
        padding: 0,
    },
};

/** A post's comments, oldest first, with the composer underneath. */
export const CommentSection = ({ slug, commentCount }: CommentSectionType) => {
    const intl = useIntl();
    const query = useComments(slug);
    const comments = flattenComments(query.data);

    return (
        <Box component="section" sx={stylingClass.section} aria-labelledby="comments-heading">
            <Typography variant="h5" component="h2" id="comments-heading">
                {intl.formatMessage({ id: "post_comment_count" }, { count: commentCount })}
            </Typography>
            <QueryState
                isPending={query.isPending}
                isError={query.isError}
                error={query.error}
                onRetry={() => void query.refetch()}
                isEmpty={comments.length === 0}
                emptyMessageId="comments_empty"
            >
                <Box component="ul" sx={stylingClass.list}>
                    {comments.map((comment) => (
                        <CommentItem key={comment.id} comment={comment} slug={slug} />
                    ))}
                </Box>
                <LoadMoreButton
                    hasNextPage={query.hasNextPage}
                    isFetchingNextPage={query.isFetchingNextPage}
                    onClick={() => void query.fetchNextPage()}
                />
            </QueryState>
            <CommentComposer slug={slug} />
        </Box>
    );
};
