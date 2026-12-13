import { useState, type MouseEvent } from "react";
import { Box, Button, Divider, IconButton, ListItemIcon, Menu, MenuItem, Tooltip, Typography } from "@mui/material";
import { LogoutOutlined, PersonOutlined } from "@mui/icons-material";
import { useIntl } from "react-intl";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import { useLogout, useSession } from "../api";
import { loginPathFor } from "../util/redirect";
import { theme } from "../theme/util";
import { UserAvatar } from "./UserAvatar";

const stylingClass = {
    guestActions: {
        display: "flex",
        gap: theme.marginSm,
    },
    signUp: {
        display: { xs: "none", sm: "inline-flex" },
    },
    avatarButton: {
        padding: 0,
    },
    menu: {
        marginTop: theme.marginSm,
    },
    identity: {
        padding: `${theme.paddingXs} ${theme.paddingMd}`,
    },
    username: {
        color: "text.secondary",
    },
};

const AUTH_PATHS = ["/login", "/register"];

/** Right side of the header: Sign in / Sign up when signed out, an avatar menu when signed in. */
export const UserMenu = () => {
    const intl = useIntl();
    const location = useLocation();
    const navigate = useNavigate();
    const { data: user, isPending } = useSession();
    const logout = useLogout();
    const [anchor, setAnchor] = useState<HTMLElement | null>(null);

    // Return here after signing in, unless already on an auth page.
    const here = location.pathname + location.search;
    const nextPath = AUTH_PATHS.includes(location.pathname) ? "/" : here;

    if (isPending) {
        return null;
    }

    if (!user) {
        return (
            <Box sx={stylingClass.guestActions}>
                <Button color="inherit" component={RouterLink} to={loginPathFor(nextPath)}>
                    {intl.formatMessage({ id: "login_title" })}
                </Button>
                <Button
                    variant="outlined"
                    color="inherit"
                    component={RouterLink}
                    to={`/register?next=${encodeURIComponent(nextPath)}`}
                    sx={stylingClass.signUp}
                >
                    {intl.formatMessage({ id: "register_title" })}
                </Button>
            </Box>
        );
    }

    const close = () => setAnchor(null);

    const handleLogout = () => {
        close();
        // Leave signed-in-only pages first, so the guard doesn't bounce to sign-in.
        if (location.pathname.startsWith("/account")) {
            navigate("/");
        }
        logout.mutate();
    };

    return (
        <>
            <Tooltip title={intl.formatMessage({ id: "user_menu_open" })}>
                <IconButton
                    onClick={(event: MouseEvent<HTMLElement>) => setAnchor(event.currentTarget)}
                    sx={stylingClass.avatarButton}
                    aria-controls={anchor ? "user-menu" : undefined}
                    aria-haspopup="true"
                    aria-expanded={anchor ? "true" : undefined}
                >
                    <UserAvatar displayName={user.displayName} avatarUrl={user.avatarUrl} />
                </IconButton>
            </Tooltip>
            <Menu
                id="user-menu"
                sx={stylingClass.menu}
                anchorEl={anchor}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
                open={Boolean(anchor)}
                onClose={close}
            >
                <Box sx={stylingClass.identity}>
                    <Typography variant="subtitle2">{user.displayName}</Typography>
                    <Typography variant="body2" sx={stylingClass.username}>
                        {`@${user.username}`}
                    </Typography>
                </Box>
                <Divider />
                <MenuItem component={RouterLink} to="/account" onClick={close}>
                    <ListItemIcon>
                        <PersonOutlined fontSize="small" />
                    </ListItemIcon>
                    {intl.formatMessage({ id: "account_title" })}
                </MenuItem>
                <MenuItem onClick={handleLogout}>
                    <ListItemIcon>
                        <LogoutOutlined fontSize="small" />
                    </ListItemIcon>
                    {intl.formatMessage({ id: "logout" })}
                </MenuItem>
            </Menu>
        </>
    );
};
