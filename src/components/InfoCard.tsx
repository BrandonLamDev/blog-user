import { Box, Paper, Typography } from "@mui/material";
import type { ReactNode } from "react";
import { theme } from "../theme/util";

export type InfoCardType = {
    /** An outlined MUI icon, shown in a tinted circle above the title. */
    icon: ReactNode;
    title: string;
    children: ReactNode;
    /** Optional link or button under the text. */
    action?: ReactNode;
};

const stylingClass = {
    paper: {
        height: "100%",
        padding: theme.paddingLg,
        display: "flex",
        flexDirection: "column",
        gap: theme.marginSm,
    },
    icon: {
        width: 48,
        height: 48,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "primary.main",
        color: "text.primary",
        marginBottom: theme.marginXs,
    },
    body: {
        color: "text.secondary",
        flexGrow: 1,
    },
    action: {
        marginTop: theme.marginSm,
    },
};

/** An icon, a short heading and a paragraph: the building block of the About and Contact pages. */
export const InfoCard = ({ icon, title, children, action }: InfoCardType) => (
    <Paper variant="outlined" sx={stylingClass.paper}>
        <Box sx={stylingClass.icon} aria-hidden>
            {icon}
        </Box>
        <Typography variant="h6" component="h3">
            {title}
        </Typography>
        <Typography variant="body2" component="div" sx={stylingClass.body}>
            {children}
        </Typography>
        {action && <Box sx={stylingClass.action}>{action}</Box>}
    </Paper>
);
