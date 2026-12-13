import { Box, Button, Typography } from "@mui/material";
import { useIntl } from "react-intl";
import { Link, PageTitle } from "../components";
import { theme } from "../theme/util";

const stylingClass = {
    container: {
        textAlign: "center",
        padding: theme.paddingXl,
    },
    message: {
        marginTop: theme.marginSm,
        marginBottom: theme.marginLg,
        color: "text.secondary",
    },
};

/**
 * Shown when a route throws while rendering or loading (a bug, or a lazy page chunk that failed
 * to download after a deploy). Unknown URLs get `NotFound` instead, inside the normal layout.
 */
export const ErrorPage = () => {
    const intl = useIntl();
    return (
        <Box sx={stylingClass.container}>
            <PageTitle title={intl.formatMessage({ id: "error_page_title" })} />
            <Typography variant="h4" component="h1">
                {intl.formatMessage({ id: "error_page_title" })}
            </Typography>
            <Typography sx={stylingClass.message}>
                {intl.formatMessage({ id: "error_page_message" })}
            </Typography>
            <Button variant="outlined" onClick={() => window.location.reload()}>
                {intl.formatMessage({ id: "action_reload" })}
            </Button>{" "}
            <Link to="/">
                <Button variant="contained">
                    {intl.formatMessage({ id: "action_back_home" })}
                </Button>
            </Link>
        </Box>
    );
};
