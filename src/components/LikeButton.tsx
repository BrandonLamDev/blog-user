import { Button } from "@mui/material";
import { Favorite, FavoriteBorder } from "@mui/icons-material";
import { useIntl } from "react-intl";
import { useLocation, useNavigate } from "react-router-dom";
import { type PostDetail, useSession, useToggleLike } from "../api";
import { loginPathFor } from "../util/redirect";

export type LikeButtonType = {
    post: PostDetail;
    /** Called with a message when liking fails (the button itself rolls back). */
    onError?: (error: unknown) => void;
};

/** Like / unlike with the count. Signed out, it sends the reader to sign in and back. */
export const LikeButton = ({ post, onError }: LikeButtonType) => {
    const intl = useIntl();
    const location = useLocation();
    const navigate = useNavigate();
    const { data: user } = useSession();
    const toggle = useToggleLike(post.slug);
    const liked = post.likedByMe === true;

    const handleClick = () => {
        if (!user) {
            navigate(loginPathFor(location.pathname + location.search));
            return;
        }
        toggle.mutate(!liked, { onError });
    };

    return (
        <Button
            variant={liked ? "contained" : "outlined"}
            color={liked ? "error" : "inherit"}
            startIcon={liked ? <Favorite /> : <FavoriteBorder />}
            onClick={handleClick}
            aria-pressed={liked}
            aria-label={intl.formatMessage({ id: liked ? "like_remove" : "like_add" })}
        >
            {intl.formatMessage({ id: "post_like_count" }, { count: post.likeCount })}
        </Button>
    );
};
