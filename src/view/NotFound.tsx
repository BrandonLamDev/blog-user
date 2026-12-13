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

/** Any URL that matches no route. */
export const NotFound = () => {
    const intl = useIntl();
    return (
        <Box sx={stylingClass.container}>
            <PageTitle title={intl.formatMessage({ id: "not_found_title" })} />
            <Typography variant="h4" component="h1">
                {intl.formatMessage({ id: "not_found_title" })}
            </Typography>
            <Typography sx={stylingClass.message}>
                {intl.formatMessage({ id: "not_found_message" })}
            </Typography>
            <Link to="/">
                <Button variant="contained">
                    {intl.formatMessage({ id: "action_back_home" })}
                </Button>
            </Link>
        </Box>
    );
};
