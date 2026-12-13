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
        },
    };
    return (
        <Box sx={stylingClass.pageContainer}>
            <Header />
            <Grid container>
                <Grid size={{ md: 2 }} />
                <Grid size={{ md: 8 }}>{children}</Grid>
                <Grid size={{ md: 2 }} />
            </Grid>
            <Footer />
        </Box>
    );
};
