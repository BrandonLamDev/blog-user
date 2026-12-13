import { Box, Grid } from "@mui/material";
import { theme } from "../theme/util";
import { useIntl } from "react-intl";
import { Link } from "./Link";

export const Footer = () => {
    const stylingClass = {
        container: {
            marginTop: theme.marginMd,
            borderTop: "#000 solid 1px",
            padding: `${theme.paddingMd} ${theme.paddingXl}`,
            textAlign: "center",
            backgroundColor: "#CBDFBD",
        },
        logoImg: {
            height: "20vh",
            width: "20vh",
        },
    };

    const intl = useIntl();
    const siteName = intl.formatMessage({ id: "site_name" });

    return (
        <Box>
            <Grid container spacing={2} sx={stylingClass.container}>
                <Grid size={{ md: 2 }} />
                <Grid size={{ xs: 12, md: 2 }}>
                    <Grid>
                        <Box
                            component="img"
                            sx={stylingClass.logoImg}
                            alt={siteName}
                            src="/img/logo.png"
                        />
                    </Grid>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>{intl.formatMessage({ id: "site_tagline" })}</Grid>
                <Grid size={{ xs: 12, md: 2 }}>
                    <Link to="/">{intl.formatMessage({ id: "home" })}</Link>
                    <br />
                    <Link to={"/about-us"}>
                        {intl.formatMessage({ id: "about_us" })}
                    </Link>
                </Grid>
                <Grid size={{ md: 2 }} />
                <Grid size={12}>
                    {intl.formatMessage(
                        { id: "copyright_text" },
                        { year: new Date().getFullYear(), siteName },
                    )}
                </Grid>
            </Grid>
        </Box>
    );
};
