import { Box, Divider, Link as MuiLink, Typography } from "@mui/material";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { Link as RouterLink } from "react-router-dom";
import { theme } from "../theme/util";

export type MarkdownType = {
    /** A post body (`contentMarkdown`). Raw HTML in it is not rendered. */
    content: string;
};

const stylingClass = {
    root: {
        overflowWrap: "anywhere",
    },
    heading: {
        marginTop: theme.marginLg,
        marginBottom: theme.marginSm,
    },
    paragraph: {
        marginBottom: theme.marginMd,
    },
    list: {
        paddingLeft: theme.paddingLg,
        marginBottom: theme.marginMd,
    },
    blockquote: {
        margin: `0 0 ${theme.marginMd}`,
        padding: `${theme.paddingXs} ${theme.paddingMd}`,
        borderLeft: 4,
        borderColor: "divider",
        color: "text.secondary",
    },
    pre: {
        overflowX: "auto",
        padding: theme.paddingMd,
        marginBottom: theme.marginMd,
        borderRadius: 1,
        backgroundColor: "grey.100",
        "& code": {
            padding: 0,
            backgroundColor: "transparent",
        },
    },
    code: {
        fontFamily: "monospace",
        fontSize: "0.9em",
        padding: `0 ${theme.paddingXs}`,
        borderRadius: 1,
        backgroundColor: "grey.100",
    },
    image: {
        display: "block",
        maxWidth: "100%",
        height: "auto",
        margin: `${theme.marginMd} auto`,
    },
    tableWrapper: {
        overflowX: "auto",
        marginBottom: theme.marginMd,
    },
    table: {
        borderCollapse: "collapse",
        "& th, & td": {
            border: 1,
            borderColor: "divider",
            padding: `${theme.paddingXs} ${theme.paddingSm}`,
            textAlign: "left",
        },
    },
    divider: {
        marginTop: theme.marginLg,
        marginBottom: theme.marginLg,
    },
};

const isInternal = (href: string) => href.startsWith("/") && !href.startsWith("//");

// Markdown elements mapped to MUI. Headings start at h4, because the post title is the page's h1.
const components: Components = {
    h1: ({ children }) => (
        <Typography variant="h4" component="h2" sx={stylingClass.heading}>{children}</Typography>
    ),
    h2: ({ children }) => (
        <Typography variant="h5" component="h3" sx={stylingClass.heading}>{children}</Typography>
    ),
    h3: ({ children }) => (
        <Typography variant="h6" component="h4" sx={stylingClass.heading}>{children}</Typography>
    ),
    h4: ({ children }) => (
        <Typography variant="subtitle1" component="h5" sx={stylingClass.heading}>{children}</Typography>
    ),
    h5: ({ children }) => (
        <Typography variant="subtitle2" component="h6" sx={stylingClass.heading}>{children}</Typography>
    ),
    h6: ({ children }) => (
        <Typography variant="subtitle2" component="h6" sx={stylingClass.heading}>{children}</Typography>
    ),
    p: ({ children }) => (
        <Typography variant="body1" sx={stylingClass.paragraph}>{children}</Typography>
    ),
    ul: ({ children }) => <Box component="ul" sx={stylingClass.list}>{children}</Box>,
    ol: ({ children }) => <Box component="ol" sx={stylingClass.list}>{children}</Box>,
    li: ({ children }) => <Typography component="li" variant="body1">{children}</Typography>,
    blockquote: ({ children }) => (
        <Box component="blockquote" sx={stylingClass.blockquote}>{children}</Box>
    ),
    pre: ({ children }) => <Box component="pre" sx={stylingClass.pre}>{children}</Box>,
    code: ({ children, className }) => (
        <Box component="code" className={className} sx={stylingClass.code}>{children}</Box>
    ),
    a: ({ children, href = "" }) =>
        isInternal(href) ? (
            <MuiLink component={RouterLink} to={href}>{children}</MuiLink>
        ) : (
            <MuiLink href={href} target="_blank" rel="noopener noreferrer">{children}</MuiLink>
        ),
    img: ({ src, alt }) => (
        <Box component="img" src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" sx={stylingClass.image} />
    ),
    table: ({ children }) => (
        <Box sx={stylingClass.tableWrapper}>
            <Box component="table" sx={stylingClass.table}>{children}</Box>
        </Box>
    ),
    hr: () => <Divider sx={stylingClass.divider} />,
};

/**
 * Renders a post's Markdown with GitHub extensions (tables, task lists, strikethrough,
 * autolinks). react-markdown never renders raw HTML and drops unsafe URLs (`javascript:`), so
 * post content can't inject script.
 */
export const Markdown = ({ content }: MarkdownType) => (
    <Box sx={stylingClass.root}>
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
            {content}
        </ReactMarkdown>
    </Box>
);
