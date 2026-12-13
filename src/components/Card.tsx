import {
    Badge,
    CardContent,
    CardMedia,
    Grid,
    Card as MaterialCard,
    Typography,
} from "@mui/material";
import { ChatBubbleOutlineOutlined, FavoriteOutlined } from "@mui/icons-material";
import { Link } from "./Link";

export type CardType = {
    blogId: string;
    imgUrl?: string;
    date: string;
    title: string;
    description?: string;
    likes?: number;
    comments?: number;
};

const stylingClass = {
    media: {
        height: 140,
    },
};

export const Card = ({
    blogId,
    imgUrl,
    date,
    title,
    description,
    likes = 0,
    comments = 0,
}: CardType) => {
    return (
        <Link to={`/post/${blogId}`}>
            <MaterialCard>
                <CardMedia
                    sx={stylingClass.media}
                    image={imgUrl}
                    title={title}
                />
                <CardContent>
                    <Grid container>
                        <Grid size={8}>
                            <Typography variant="caption">{date}</Typography>
                        </Grid>
                        <Grid size={2}>
                            <Badge badgeContent={likes} color="info">
                                <FavoriteOutlined />
                            </Badge>
                        </Grid>
                        <Grid size={2}>
                            <Badge badgeContent={comments} color="info">
                                <ChatBubbleOutlineOutlined />
                            </Badge>
                        </Grid>
                    </Grid>
                    <Typography variant="h5">{title}</Typography>
                    <Typography variant="body2">{description}</Typography>
                </CardContent>
            </MaterialCard>
        </Link>
    );
};
