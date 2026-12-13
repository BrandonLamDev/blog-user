import { Box, Container, Divider, Grid, Link as MuiLink, Stack, Typography } from "@mui/material";
import { useIntl } from "react-intl";
import { Link as RouterLink } from "react-router-dom";
import { theme } from "../theme/util";

const stylingClass = {
    footer: {
        marginTop: theme.marginXxl,
        backgroundColor: "#CBDFBD",
        borderTop: 1,
        borderColor: "divider",
    },
    content: {
        paddingTop: theme.paddingXl,
        paddingBottom: theme.paddingLg,
    },
    brand: {
        display: "inline-flex",
        alignItems: "center",
        gap: theme.marginSm,
        color: "text.primary",
        textDecoration: "none",
    },
    brandLogo: {
        height: 48,
        width: 48,
        objectFit: "contain",
    },
    brandName: {
        fontWeight: 700,
        letterSpacing: ".1rem",
    },
    tagline: {
        marginTop: theme.marginSm,
        maxWidth: 360,
    },
    navHeading: {
        fontWeight: 700,
        letterSpacing: ".1rem",
        marginBottom: theme.marginSm,
    },
    navLink: {
        color: "text.secondary",
        "&:hover": {
            color: "text.primary",
        },
    },
    divider: {
        marginTop: theme.marginLg,
        marginBottom: theme.marginMd,
    },
};

const pages = [
    { label: "home", path: "/" },
    { label: "about_us", path: "/about-us" },
    { label: "contact_us", path: "/contact-us" },
];

export const Footer = () => {
    const intl = useIntl();
    const siteName = intl.formatMessage({ id: "site_name" });

    return (
        <Box component="footer" sx={stylingClass.footer}>
            <Container maxWidth="xl" sx={stylingClass.content}>
                <Grid container spacing={4}>
                    <Grid size={{ xs: 12, md: 8 }}>
                        <Box component={RouterLink} to="/" sx={stylingClass.brand}>
                            <Box
                                component="img"
                                src="/img/logo.png"
                                alt=""
                                sx={stylingClass.brandLogo}
                            />
                            <Typography component="span" variant="h6" sx={stylingClass.brandName}>
                                {siteName}
                            </Typography>
                        </Box>
                        <Typography variant="body2" color="text.secondary" sx={stylingClass.tagline}>
                            {intl.formatMessage({ id: "site_tagline" })}
                        </Typography>
                    </Grid>

                    <Grid
                        size={{ xs: 12, md: 4 }}
                        component="nav"
                        aria-label={intl.formatMessage({ id: "footer_nav_label" })}
                    >
                        <Typography variant="overline" component="h2" sx={stylingClass.navHeading}>
                            {intl.formatMessage({ id: "footer_explore" })}
                        </Typography>
                        <Stack spacing={1}>
                            {pages.map((page) => (
                                <MuiLink
                                    key={page.label}
                                    component={RouterLink}
                                    to={page.path}
                                    variant="body2"
                                    underline="hover"
                                    sx={stylingClass.navLink}
                                >
                                    {intl.formatMessage({ id: page.label })}
                                </MuiLink>
                            ))}
                        </Stack>
                    </Grid>
                </Grid>

                <Divider sx={stylingClass.divider} />

                <Typography variant="caption" color="text.secondary" component="p">
                    {intl.formatMessage(
                        { id: "copyright_text" },
                        { year: new Date().getFullYear(), siteName },
                    )}
                </Typography>
            </Container>
        </Box>
    );
};
