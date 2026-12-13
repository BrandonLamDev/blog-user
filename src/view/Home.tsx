import { useIntl } from "react-intl";
import { Card } from "../components/Card";
import { Grid, Typography } from "@mui/material";

export const Home = () => {
    const intl = useIntl();
    const dummyData = [
        {
            imgUrl: "/img/logo.png",
            date: "February 27, 2024",
            title: "Card title yo",
            blogId: "1",
            description:
                "Lorem ipsum baby yeah! ashdi ausdiuga isudgiua sddasd",
            likes: 251,
            comments: 5,
        },
        {
            imgUrl: "/img/logo.png",
            date: "February 27, 2024",
            title: "Card title yo",
            blogId: "2",
            description:
                "Lorem ipsum baby yeah! ashdi ausdiuga isudgiua sddasd",
            likes: 251,
            comments: 5,
        },
        {
            imgUrl: "/img/logo.png",
            date: "February 27, 2024",
            title: "Card title yo",
            blogId: "3",
            description:
                "Lorem ipsum baby yeah! ashdi ausdiuga isudgiua sddasd",
            likes: 251,
            comments: 5,
        },
        {
            imgUrl: "/img/logo.png",
            date: "February 27, 2024",
            title: "Card title yo",
            blogId: "4",
            description:
                "Lorem ipsum baby yeah! ashdi ausdiuga isudgiua sddasd",
            likes: 251,
            comments: 5,
        },
        {
            imgUrl: "/img/logo.png",
            date: "February 27, 2024",
            title: "Card title yo",
            blogId: "5",
            description:
                "Lorem ipsum baby yeah! ashdi ausdiuga isudgiua sddasd",
            likes: 251,
            comments: 5,
        },
        {
            imgUrl: "/img/logo.png",
            date: "February 27, 2024",
            title: "Card title yo",
            blogId: "6",
            description:
                "Lorem ipsum baby yeah! ashdi ausdiuga isudgiua sddasd",
            likes: 251,
            comments: 5,
        },
    ];
    return (
        <>
            <Typography variant="h5" sx={{ textAlign: "center" }}>
                {intl.formatMessage({ id: "home" })}
            </Typography>
            <Grid container spacing={4}>
                {dummyData.map((item) => (
                    <Grid size={{ md: 3, xs: 12 }} key={item.blogId}>
                        <Card
                            blogId={item.blogId}
                            imgUrl={item.imgUrl}
                            date={item.date}
                            title={item.title}
                            description={item.description}
                            likes={item.likes}
                            comments={item.comments}
                        />
                    </Grid>
                ))}
            </Grid>
        </>
    );
};
