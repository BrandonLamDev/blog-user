import { useIntl } from "react-intl";
import PageContainer from "../container/PageContainer";
import { Card } from "../components/Card";
import { Grid2 as Grid, Typography } from "@mui/material";

const Home = () => {
    const intl = useIntl();
    return (
        <PageContainer>
            <>
                <Typography variant="h5" textAlign="center">
                    {intl.formatMessage({ id: "home" })}
                </Typography>
                <Grid container spacing={4}>
                    <Grid size={{ md: 3, xs: 12 }}>
                        <Card
                            imgUrl={"/img/logo.png"}
                            date="February 27, 2024"
                            title="Card title yo"
                            description="Lorem ipsum baby yeah! ashdi ausdiuga isudgiua sddasd"
                            likes={251}
                            comments={5}
                        />
                    </Grid>
                    <Grid size={{ md: 3, xs: 12 }}>
                        <Card
                            imgUrl={"/img/logo.png"}
                            date="February 27, 2024"
                            title="Card title yo"
                            description="Lorem ipsum baby yeah! ashdi ausdiuga isudgiua sddasd"
                            likes={251}
                            comments={5}
                        />
                    </Grid>
                    <Grid size={{ md: 3, xs: 12 }}>
                        <Card
                            imgUrl={"/img/logo.png"}
                            date="February 27, 2024"
                            title="Card title yo"
                            description="Lorem ipsum baby yeah! ashdi ausdiuga isudgiua sddasd"
                            likes={251}
                            comments={5}
                        />
                    </Grid>
                    <Grid size={{ md: 3, xs: 12 }}>
                        <Card
                            imgUrl={"/img/logo.png"}
                            date="February 27, 2024"
                            title="Card title yo"
                            description="Lorem ipsum baby yeah! ashdi ausdiuga isudgiua sddasd"
                            likes={251}
                            comments={5}
                        />
                    </Grid>
                    <Grid size={{ md: 3, xs: 12 }}>
                        <Card
                            imgUrl={"/img/logo.png"}
                            date="February 27, 2024"
                            title="Card title yo"
                            description="Lorem ipsum baby yeah! ashdi ausdiuga isudgiua sddasd"
                            likes={251}
                            comments={5}
                        />
                    </Grid>
                </Grid>
            </>
        </PageContainer>
    );
};

export default Home;
