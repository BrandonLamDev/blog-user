import { Box, CircularProgress } from "@mui/material";
import { Navigate, Outlet, useSearchParams } from "react-router-dom";
import { useSession } from "../api";
import { theme } from "../theme/util";
import { safeNext } from "../util/redirect";

const stylingClass = {
    centered: {
        display: "flex",
        justifyContent: "center",
        padding: theme.paddingXl,
    },
};

/**
 * Route wrapper for sign-in and sign-up: once signed in (including right after submitting the
 * form), go to `?next=` or home.
 */
export const RequireGuest = () => {
    const [searchParams] = useSearchParams();
    const { data: user, isPending } = useSession();

    if (isPending) {
        return (
            <Box sx={stylingClass.centered}>
                <CircularProgress />
            </Box>
        );
    }
    if (user) {
        return <Navigate to={safeNext(searchParams.get("next"))} replace />;
    }
    return <Outlet />;
};
