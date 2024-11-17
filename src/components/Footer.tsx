import { Box, Grid2 as Grid } from "@mui/material";

const Footer = () => {
    const stylingClass = {
        container: {
            marginTop: "8px",
            border: "#000 solid 1px",
            padding: "16px 32px",
        },
    };

    return (
        <Box>
            <Grid container spacing={2} sx={stylingClass.container}>
                <Grid size={2}>Logo</Grid>
                <Grid size={8}>Content</Grid>
                <Grid size={2}>Some links</Grid>
            </Grid>
        </Box>
    );
};

export default Footer;
