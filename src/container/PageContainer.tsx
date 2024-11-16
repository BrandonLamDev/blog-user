import { Box, Grid as Grid } from "@mui/material";
import { Footer, Header } from "../components";
import { JSX } from "react";

type PageContainerType = {
    pageName?: string;
    children: JSX.Element;
};

const PageContainer = ({ pageName, children }: PageContainerType) => {
    const stylingClass = {
        pageContainer: {
            backgroundColor: "#F6F4D2",
        },
    };
    return (
        <Box sx={stylingClass.pageContainer}>
            <Header pageName={pageName} />
            <Grid container>
                <Grid size={{ md: 2 }} />
                <Grid size={{ md: 8 }}>{children}</Grid>
                <Grid size={{ md: 2 }} />
            </Grid>
            <Footer />
        </Box>
    );
};

export default PageContainer;
