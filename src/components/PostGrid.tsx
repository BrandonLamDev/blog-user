import { Grid, Skeleton } from "@mui/material";
import { usePostList } from "../api";
import { Card } from "./Card";
import { LoadMoreButton } from "./LoadMoreButton";
import { QueryState } from "./QueryState";

export type PostGridType = {
    /** Only posts with this tag slug. */
    tag?: string;
    /** Only posts by this author id. */
    author?: string;
    /** en.json key shown when there are no posts. */
    emptyMessageId?: string;
};

const stylingClass = {
    skeleton: {
        height: 320,
    },
};

const gridItemSize = { xs: 12, sm: 6, md: 4, lg: 3 };

const PostGridSkeleton = () => (
    <Grid container spacing={4}>
        {Array.from({ length: 4 }, (_, index) => (
            <Grid size={gridItemSize} key={index}>
                <Skeleton variant="rounded" sx={stylingClass.skeleton} />
            </Grid>
        ))}
    </Grid>
);

/** Published posts as cards, newest first, with "Load more". */
export const PostGrid = ({
    tag,
    author,
    emptyMessageId = "posts_empty",
}: PostGridType) => {
    const query = usePostList({ tag, author });
    const posts = query.data?.pages.flatMap((page) => page.items) ?? [];

    return (
        <QueryState
            isPending={query.isPending}
            isError={query.isError}
            error={query.error}
            onRetry={() => void query.refetch()}
            isEmpty={posts.length === 0}
            emptyMessageId={emptyMessageId}
            loading={<PostGridSkeleton />}
        >
            <Grid container spacing={4}>
                {posts.map((post) => (
                    <Grid size={gridItemSize} key={post.id}>
                        <Card post={post} />
                    </Grid>
                ))}
            </Grid>
            <LoadMoreButton
                hasNextPage={query.hasNextPage}
                isFetchingNextPage={query.isFetchingNextPage}
                onClick={() => void query.fetchNextPage()}
            />
        </QueryState>
    );
};
