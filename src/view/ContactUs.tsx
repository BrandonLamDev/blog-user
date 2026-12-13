import { ForumOutlined, MailOutlined, ScheduleOutlined } from "@mui/icons-material";
import { Box, Button, Grid, Link as MuiLink, Typography } from "@mui/material";
import { useIntl } from "react-intl";
import { Link as RouterLink } from "react-router-dom";
import { InfoCard, PageTitle } from "../components";
import { theme } from "../theme/util";

const stylingClass = {
    page: {
        paddingX: theme.paddingMd,
        paddingY: theme.paddingLg,
    },
    header: {
        textAlign: "center",
        marginBottom: theme.marginXl,
    },
    lead: {
        marginTop: theme.marginMd,
        marginX: "auto",
        maxWidth: 640,
        color: "text.secondary",
    },
    email: {
        fontWeight: 600,
        wordBreak: "break-all",
    },
};

export const ContactUs = () => {
    const intl = useIntl();
    const siteName = intl.formatMessage({ id: "site_name" });
    const email = intl.formatMessage({ id: "contact_email" });
    const subject = encodeURIComponent(intl.formatMessage({ id: "contact_email_subject" }, { siteName }));
    const mailto = `mailto:${email}?subject=${subject}`;

    return (
        <Box sx={stylingClass.page}>
            <PageTitle
                title={intl.formatMessage({ id: "title_contact_us" })}
                description={intl.formatMessage({ id: "contact_meta_description" }, { siteName })}
            />

            <Box component="header" sx={stylingClass.header}>
                <Typography variant="h4" component="h1">
                    {intl.formatMessage({ id: "contact_heading" })}
                </Typography>
                <Typography variant="body1" sx={stylingClass.lead}>
                    {intl.formatMessage({ id: "contact_lead" })}
                </Typography>
            </Box>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 4 }}>
                    <InfoCard
                        icon={<MailOutlined />}
                        title={intl.formatMessage({ id: "contact_email_title" })}
                        action={
                            <Button variant="contained" href={mailto}>
                                {intl.formatMessage({ id: "contact_email_action" })}
                            </Button>
                        }
                    >
                        {intl.formatMessage({ id: "contact_email_body" })}{" "}
                        <MuiLink href={mailto} color="inherit" sx={stylingClass.email}>
                            {email}
                        </MuiLink>
                    </InfoCard>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <InfoCard
                        icon={<ForumOutlined />}
                        title={intl.formatMessage({ id: "contact_comments_title" })}
                        action={
                            <Button variant="outlined" color="inherit" component={RouterLink} to="/">
                                {intl.formatMessage({ id: "contact_comments_action" })}
                            </Button>
                        }
                    >
                        {intl.formatMessage({ id: "contact_comments_body" })}
                    </InfoCard>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <InfoCard
                        icon={<ScheduleOutlined />}
                        title={intl.formatMessage({ id: "contact_response_title" })}
                    >
                        {intl.formatMessage({ id: "contact_response_body" })}
                    </InfoCard>
                </Grid>
            </Grid>
        </Box>
    );
};
