import { useState, type MouseEvent } from "react";
import {
    AppBar,
    Box,
    Button,
    Container,
    IconButton,
    Menu,
    MenuItem,
    Toolbar,
    Typography,
} from "@mui/material";
import { MenuOutlined } from "@mui/icons-material";
import { Helmet } from "react-helmet-async";
import { useIntl } from "react-intl";
import { Link as RouterLink } from "react-router-dom";
import { theme } from "../theme/util";
import { Link } from "./Link";
import { UserMenu } from "./UserMenu";

const stylingClass = {
    appBar: {
        marginBottom: theme.marginMd,
    },
    brand: {
        display: "flex",
        alignItems: "center",
        gap: theme.marginSm,
    },
    brandLogo: {
        height: 40,
        width: 40,
        objectFit: "contain",
    },
    brandName: {
        fontWeight: 700,
        letterSpacing: ".1rem",
        color: "text.primary",
    },
    brandDesktop: {
        marginRight: theme.marginMd,
        display: { xs: "none", md: "flex" },
    },
    brandMobile: {
        flexGrow: 1,
        display: { xs: "flex", md: "none" },
    },
    navMobile: {
        display: { xs: "flex", md: "none" },
    },
    navMobileMenu: {
        display: { xs: "block", md: "none" },
    },
    navDesktop: {
        flexGrow: 1,
        display: { xs: "none", md: "flex" },
    },
    navButton: {
        marginTop: theme.marginMd,
        marginBottom: theme.marginMd,
        color: "inherit",
    },
};

const pages = [
    { label: "about_us", path: "/about-us" },
    { label: "contact_us", path: "/contact-us" },
];

// The site logo and name, linking home. The logo image already contains the name, but it's
// unreadable at this size, so the name is also shown as text.
const Brand = ({ siteName }: { siteName: string }) => (
    <Link to="/">
        <Box sx={stylingClass.brand}>
            <Box component="img" src="/img/logo.png" alt="" sx={stylingClass.brandLogo} />
            <Typography component="span" variant="h6" noWrap sx={stylingClass.brandName}>
                {siteName}
            </Typography>
        </Box>
    </Link>
);

export const Header = () => {
    const intl = useIntl();
    const siteName = intl.formatMessage({ id: "site_name" });
    const [anchorElNav, setAnchorElNav] = useState<HTMLElement | null>(null);

    const handleCloseNavMenu = () => setAnchorElNav(null);

    return (
        <>
            {/* Pages set their own title with PageTitle; this adds the site name to it. */}
            <Helmet titleTemplate={`%s · ${siteName}`} defaultTitle={siteName}>
                <meta name="description" content={intl.formatMessage({ id: "site_tagline" })} />
            </Helmet>

            <AppBar position="static" sx={stylingClass.appBar}>
                <Container maxWidth="xl">
                    <Toolbar disableGutters>
                        <Box sx={stylingClass.brandDesktop}>
                            <Brand siteName={siteName} />
                        </Box>

                        {/* Small screens: the pages go in a menu. */}
                        <Box sx={stylingClass.navMobile}>
                            <IconButton
                                size="large"
                                aria-label={intl.formatMessage({ id: "nav_menu_open" })}
                                aria-controls="nav-menu"
                                aria-haspopup="true"
                                onClick={(event: MouseEvent<HTMLElement>) =>
                                    setAnchorElNav(event.currentTarget)
                                }
                                color="inherit"
                            >
                                <MenuOutlined />
                            </IconButton>
                            <Menu
                                id="nav-menu"
                                anchorEl={anchorElNav}
                                anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                                keepMounted
                                transformOrigin={{ vertical: "top", horizontal: "left" }}
                                open={Boolean(anchorElNav)}
                                onClose={handleCloseNavMenu}
                                sx={stylingClass.navMobileMenu}
                            >
                                {pages.map((page) => (
                                    <MenuItem
                                        key={page.label}
                                        component={RouterLink}
                                        to={page.path}
                                        onClick={handleCloseNavMenu}
                                    >
                                        {intl.formatMessage({ id: page.label })}
                                    </MenuItem>
                                ))}
                            </Menu>
                        </Box>
                        <Box sx={stylingClass.brandMobile}>
                            <Brand siteName={siteName} />
                        </Box>

                        <Box sx={stylingClass.navDesktop}>
                            {pages.map((page) => (
                                <Button
                                    key={page.label}
                                    component={RouterLink}
                                    to={page.path}
                                    sx={stylingClass.navButton}
                                >
                                    {intl.formatMessage({ id: page.label })}
                                </Button>
                            ))}
                        </Box>

                        <UserMenu />
                    </Toolbar>
                </Container>
            </AppBar>
        </>
    );
};
