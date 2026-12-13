import { Typography } from "@mui/material";
import { useIntl } from "react-intl";
import { useSearchParams } from "react-router-dom";
import { PageTitle, PostGrid, TagFilter } from "../components";
import { theme } from "../theme/util";

const stylingClass = {
    heading: {
        textAlign: "center",
        marginBottom: theme.marginMd,
    },
};

export const Home = () => {
    const intl = useIntl();
    const [searchParams, setSearchParams] = useSearchParams();
    // The tag lives in the URL (/?tag=dotnet) so filtered views can be linked and shared.
    const tag = searchParams.get("tag") ?? undefined;

    const handleTagChange = (slug: string | undefined) => {
        setSearchParams(slug ? { tag: slug } : {});
    };

    return (
        <>
            <PageTitle title={intl.formatMessage({ id: "home" })} />
            <Typography variant="h5" component="h1" sx={stylingClass.heading}>
                {intl.formatMessage({ id: "home_heading" })}
            </Typography>
            <TagFilter selected={tag} onChange={handleTagChange} />
            <PostGrid
                tag={tag}
                emptyMessageId={tag ? "posts_empty_tag" : "posts_empty"}
            />
        </>
    );
};
