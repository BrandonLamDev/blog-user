import { Box, Button } from "@mui/material";
import { useIntl } from "react-intl";
import { theme } from "../theme/util";

export type LoadMoreButtonType = {
    hasNextPage: boolean;
    isFetchingNextPage: boolean;
    onClick: () => void;
};

const stylingClass = {
    container: {
        display: "flex",
        justifyContent: "center",
        marginTop: theme.marginLg,
        marginBottom: theme.marginLg,
    },
};

/** "Load more" under an infinite list. Renders nothing once every page is loaded. */
export const LoadMoreButton = ({
    hasNextPage,
    isFetchingNextPage,
    onClick,
}: LoadMoreButtonType) => {
    const intl = useIntl();

    if (!hasNextPage) {
        return null;
    }

    return (
        <Box sx={stylingClass.container}>
            <Button
                variant="outlined"
                onClick={onClick}
                loading={isFetchingNextPage}
            >
                {intl.formatMessage({ id: "action_load_more" })}
            </Button>
        </Box>
    );
};
