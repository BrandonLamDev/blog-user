import { Link as ReactRouterDomLink } from "react-router-dom";

const stylingClass = {
    link: {
        textDecoration: "none",
    },
};

type LinkType = {
    to: string;
    children: React.ReactNode;
};

export const Link = ({ to, children }: LinkType) => {
    return (
        <ReactRouterDomLink to={to} style={stylingClass.link}>
            {children}
        </ReactRouterDomLink>
    );
};
