import { Box, Grid as Grid } from "@mui/material";
import { Footer, Header } from "../components";
import { JSX } from "react";

type PageContainerType = {
    children: JSX.Element;
};

export const PageContainer = ({ children }: PageContainerType) => {
    const stylingClass = {
        pageContainer: {
            backgroundColor: "#F6F4D2",
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
        },
        // Takes the spare height, so the footer stays at the bottom on short pages.
        main: {
            flexGrow: 1,
        },
    };
    return (
        <Box sx={stylingClass.pageContainer}>
            <Header />
            <Grid container component="main" sx={stylingClass.main}>
                <Grid size={{ md: 2 }} />
                <Grid size={{ md: 8 }}>{children}</Grid>
                <Grid size={{ md: 2 }} />
            </Grid>
            <Footer />
        </Box>
    );
};
