import { Alert, Box, Paper, Typography } from "@mui/material";
import type { FormEvent, ReactNode } from "react";
import { theme } from "../theme/util";

export type FormCardType = {
    title: string;
    /** A form-level error (the field errors go on the fields). */
    error?: string;
    /** A success message, shown above the fields. */
    success?: string;
    onSubmit: () => void;
    children: ReactNode;
    /** Shown under the form, e.g. a link to the other auth page. */
    footer?: ReactNode;
    /** Narrow, centred card for sign-in and sign-up; full width for account sections. */
    narrow?: boolean;
};

const stylingClass = {
    paper: {
        padding: theme.paddingLg,
        marginBottom: theme.marginLg,
    },
    narrow: {
        maxWidth: 440,
        marginLeft: "auto",
        marginRight: "auto",
    },
    title: {
        marginBottom: theme.marginMd,
    },
    alert: {
        marginBottom: theme.marginMd,
    },
    fields: {
        display: "flex",
        flexDirection: "column",
        gap: theme.marginMd,
    },
    footer: {
        marginTop: theme.marginMd,
        textAlign: "center",
    },
};

/** A titled card with a form in it. Handles preventDefault and the error/success banners. */
export const FormCard = ({
    title,
    error,
    success,
    onSubmit,
    children,
    footer,
    narrow = false,
}: FormCardType) => {
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onSubmit();
    };

    return (
        <Paper sx={narrow ? { ...stylingClass.paper, ...stylingClass.narrow } : stylingClass.paper}>
            <Typography variant="h5" component="h1" sx={stylingClass.title}>
                {title}
            </Typography>
            {error && (
                <Alert severity="error" sx={stylingClass.alert} role="alert">
                    {error}
                </Alert>
            )}
            {success && (
                <Alert severity="success" sx={stylingClass.alert}>
                    {success}
                </Alert>
            )}
            <Box component="form" noValidate onSubmit={handleSubmit} sx={stylingClass.fields}>
                {children}
            </Box>
            {footer && <Box sx={stylingClass.footer}>{footer}</Box>}
        </Paper>
    );
};
