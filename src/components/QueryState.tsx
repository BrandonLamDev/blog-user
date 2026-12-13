import { Alert, Box, Button, CircularProgress, Typography } from "@mui/material";
import type { ReactNode } from "react";
import { useIntl } from "react-intl";
import { theme } from "../theme/util";
import { getErrorMessage } from "../util/errors";
import { isApiError } from "../api";

export type QueryStateType = {
    isPending: boolean;
    isError: boolean;
    error: unknown;
    /** Called by the Retry button. Pass the query's `refetch`. */
    onRetry?: () => void;
    /** When true (and loaded), shows `emptyMessageId` instead of the children. */
    isEmpty?: boolean;
    /** en.json key for the empty state. */
    emptyMessageId?: string;
    /** Shown while loading. Defaults to a spinner. */
    loading?: ReactNode;
    children: ReactNode;
};

const stylingClass = {
    centered: {
        display: "flex",
        justifyContent: "center",
        padding: theme.paddingXl,
    },
    empty: {
        textAlign: "center",
        padding: theme.paddingXl,
        color: "text.secondary",
    },
};

/** The loading, error and empty states every data-driven view needs, in one place. */
export const QueryState = ({
    isPending,
    isError,
    error,
    onRetry,
    isEmpty = false,
    emptyMessageId = "state_empty",
    loading,
    children,
}: QueryStateType) => {
    const intl = useIntl();

    if (isPending) {
        return (
            loading ?? (
                <Box sx={stylingClass.centered}>
                    <CircularProgress
                        aria-label={intl.formatMessage({ id: "state_loading" })}
                    />
                </Box>
            )
        );
    }

    if (isError) {
        // A 4xx (not found, forbidden...) won't change on retry, so don't offer one.
        const canRetry =
            onRetry !== undefined &&
            !(isApiError(error) && error.status >= 400 && error.status < 500);
        return (
            <Alert
                severity="error"
                action={
                    canRetry && (
                        <Button color="inherit" size="small" onClick={onRetry}>
                            {intl.formatMessage({ id: "action_retry" })}
                        </Button>
                    )
                }
            >
                {getErrorMessage(intl, error)}
            </Alert>
        );
    }

    if (isEmpty) {
        return (
            <Typography sx={stylingClass.empty}>
                {intl.formatMessage({ id: emptyMessageId })}
            </Typography>
        );
    }

    return <>{children}</>;
};
