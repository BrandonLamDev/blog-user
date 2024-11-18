import { Box, Grid2 as Grid, Link } from "@mui/material";
import { theme } from "../theme/util";
import { useIntl } from "react-intl";
import { Link as RouterLink } from "react-router-dom";

const Footer = () => {
    const stylingClass = {
        container: {
            marginTop: theme.marginMd,
            borderTop: "#000 solid 1px",
            borderBottom: "#000 solid 1px",
            padding: `${theme.paddingMd} ${theme.paddingXl}`,
            textAlign: "center",
            backgroundColor: "#F6F4D2",
        },
        logoImg: {
            height: "20vh",
            width: "20vh",
        },
    };

    const intl = useIntl();
    const dummyText = intl.formatMessage({
        id: "dummy_text",
    });

    return (
        <Box>
            <Grid container spacing={2} sx={stylingClass.container}>
                <Grid size={{ md: 2 }} />
                <Grid size={{ xs: 12, md: 2 }}>
                    <Grid>
                        <Box
                            component="img"
                            sx={stylingClass.logoImg}
                            alt="Logo"
                            src="/img/logo.png"
                        />
                    </Grid>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>{dummyText}</Grid>
                <Grid size={{ xs: 12, md: 2 }}>
                    <Link component={RouterLink} to="/">
                        {intl.formatMessage({ id: "home" })}
                    </Link>
                    <br />
                    <Link component={RouterLink} to="/AboutUs">
                        {intl.formatMessage({ id: "about_us" })}
                    </Link>
                </Grid>
                <Grid size={{ md: 2 }} />
                <Grid size={12}>
                    {intl.formatMessage({ id: "copyright_text" })}
                </Grid>
            </Grid>
        </Box>
    );
};

export default Footer;
