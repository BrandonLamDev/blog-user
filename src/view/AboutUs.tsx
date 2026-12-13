import {
    AutoStoriesOutlined,
    ForumOutlined,
    SelfImprovementOutlined,
} from "@mui/icons-material";
import { Box, Button, Grid, Paper, Stack, Typography } from "@mui/material";
import { useIntl } from "react-intl";
import { Link as RouterLink } from "react-router-dom";
import { InfoCard, PageTitle } from "../components";
import { theme } from "../theme/util";

const stylingClass = {
    page: {
        paddingX: theme.paddingMd,
        paddingY: theme.paddingLg,
    },
    hero: {
        padding: theme.paddingXl,
        textAlign: "center",
        marginBottom: theme.marginXl,
    },
    logo: {
        height: 96,
        width: 96,
        objectFit: "contain",
        marginBottom: theme.marginMd,
    },
    lead: {
        marginTop: theme.marginMd,
        marginX: "auto",
        maxWidth: 640,
        color: "text.secondary",
    },
    sectionHeading: {
        marginBottom: theme.marginMd,
    },
    story: {
        marginBottom: theme.marginXl,
        maxWidth: 720,
    },
    paragraph: {
        marginBottom: theme.marginMd,
    },
    pillars: {
        marginBottom: theme.marginXl,
    },
    cta: {
        padding: theme.paddingXl,
        textAlign: "center",
    },
    ctaButtons: {
        justifyContent: "center",
    },
    ctaText: {
        marginTop: theme.marginSm,
        marginBottom: theme.marginLg,
        color: "text.secondary",
    },
};

const pillars = [
    { id: "reflections", icon: <SelfImprovementOutlined /> },
    { id: "stories", icon: <AutoStoriesOutlined /> },
    { id: "conversation", icon: <ForumOutlined /> },
];

export const AboutUs = () => {
    const intl = useIntl();
    const siteName = intl.formatMessage({ id: "site_name" });

    return (
        <Box sx={stylingClass.page}>
            <PageTitle
                title={intl.formatMessage({ id: "title_about_us" })}
                description={intl.formatMessage({ id: "about_meta_description" }, { siteName })}
            />

            <Paper component="section" sx={stylingClass.hero}>
                <Box component="img" src="/img/logo.png" alt="" sx={stylingClass.logo} />
                <Typography variant="h4" component="h1">
                    {intl.formatMessage({ id: "about_heading" }, { siteName })}
                </Typography>
                <Typography variant="body1" sx={stylingClass.lead}>
                    {intl.formatMessage({ id: "about_lead" })}
                </Typography>
            </Paper>

            <Box component="section" sx={stylingClass.story}>
                <Typography variant="h5" component="h2" sx={stylingClass.sectionHeading}>
                    {intl.formatMessage({ id: "about_story_heading" })}
                </Typography>
                <Typography sx={stylingClass.paragraph}>
                    {intl.formatMessage({ id: "about_story_1" }, { siteName })}
                </Typography>
                <Typography sx={stylingClass.paragraph}>
                    {intl.formatMessage({ id: "about_story_2" })}
                </Typography>
            </Box>

            <Box component="section" sx={stylingClass.pillars}>
                <Typography variant="h5" component="h2" sx={stylingClass.sectionHeading}>
                    {intl.formatMessage({ id: "about_pillars_heading" })}
                </Typography>
                <Grid container spacing={3}>
                    {pillars.map((pillar) => (
                        <Grid key={pillar.id} size={{ xs: 12, md: 4 }}>
                            <InfoCard
                                icon={pillar.icon}
                                title={intl.formatMessage({ id: `about_pillar_${pillar.id}_title` })}
                            >
                                {intl.formatMessage({ id: `about_pillar_${pillar.id}_body` })}
                            </InfoCard>
                        </Grid>
                    ))}
                </Grid>
            </Box>

            <Paper component="section" variant="outlined" sx={stylingClass.cta}>
                <Typography variant="h5" component="h2">
                    {intl.formatMessage({ id: "about_cta_heading" })}
                </Typography>
                <Typography sx={stylingClass.ctaText}>
                    {intl.formatMessage({ id: "about_cta_body" })}
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={stylingClass.ctaButtons}>
                    <Button variant="contained" component={RouterLink} to="/">
                        {intl.formatMessage({ id: "about_cta_read" })}
                    </Button>
                    <Button variant="outlined" color="inherit" component={RouterLink} to="/contact-us">
                        {intl.formatMessage({ id: "about_cta_contact" })}
                    </Button>
                </Stack>
            </Paper>
        </Box>
    );
};
