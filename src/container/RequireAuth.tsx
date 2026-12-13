import { Box, CircularProgress } from "@mui/material";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSession } from "../api";
import { theme } from "../theme/util";
import { loginPathFor } from "../util/redirect";

const stylingClass = {
    centered: {
        display: "flex",
        justifyContent: "center",
        padding: theme.paddingXl,
    },
};

/** Route wrapper: renders its child routes only when signed in, otherwise sends to sign-in. */
export const RequireAuth = () => {
    const location = useLocation();
    const { data: user, isPending } = useSession();

    if (isPending) {
        return (
            <Box sx={stylingClass.centered}>
                <CircularProgress />
            </Box>
        );
    }
    if (!user) {
        return <Navigate to={loginPathFor(location.pathname + location.search)} replace />;
    }
    return <Outlet />;
};
