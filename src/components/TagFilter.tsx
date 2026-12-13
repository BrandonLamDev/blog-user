import { Box, Chip } from "@mui/material";
import { useIntl } from "react-intl";
import { useTags } from "../api";
import { theme } from "../theme/util";

export type TagFilterType = {
    /** The selected tag slug, or undefined for all posts. */
    selected?: string;
    onChange: (slug: string | undefined) => void;
};

const stylingClass = {
    container: {
        display: "flex",
        flexWrap: "wrap",
        gap: theme.marginSm,
        marginBottom: theme.marginLg,
    },
};

/**
 * Chips for filtering posts by tag. Only tags with published posts are listed. If the tags fail
 * to load, the filter just doesn't show: the post list still works without it.
 */
export const TagFilter = ({ selected, onChange }: TagFilterType) => {
    const intl = useIntl();
    const { data } = useTags();
    const tags = (data ?? []).filter((tag) => tag.publishedPostCount > 0);

    if (tags.length === 0) {
        return null;
    }

    return (
        <Box sx={stylingClass.container} role="group" aria-label={intl.formatMessage({ id: "tags_filter_label" })}>
            <Chip
                label={intl.formatMessage({ id: "tags_all" })}
                color={selected ? "default" : "primary"}
                onClick={() => onChange(undefined)}
            />
            {tags.map((tag) => (
                <Chip
                    key={tag.id}
                    label={`${tag.name} (${tag.publishedPostCount})`}
                    color={selected === tag.slug ? "primary" : "default"}
                    onClick={() => onChange(selected === tag.slug ? undefined : tag.slug)}
                />
            ))}
        </Box>
    );
};
