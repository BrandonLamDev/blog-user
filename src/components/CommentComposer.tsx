import { useState } from "react";
import { Alert, Box, Button, TextField, Typography } from "@mui/material";
import { useIntl } from "react-intl";
import { useLocation } from "react-router-dom";
import { useCreateComment, useSession } from "../api";
import { theme } from "../theme/util";
import { getErrorMessage } from "../util/errors";
import { loginPathFor } from "../util/redirect";
import { COMMENT_MAX_LENGTH } from "../util/validation";
import { Link } from "./Link";

export type CommentComposerType = {
    slug: string;
};

const stylingClass = {
    container: {
        marginTop: theme.marginMd,
        marginBottom: theme.marginMd,
    },
    actions: {
        display: "flex",
        justifyContent: "flex-end",
        marginTop: theme.marginSm,
    },
    alert: {
        marginTop: theme.marginSm,
    },
    prompt: {
        padding: theme.paddingMd,
        borderRadius: 1,
        backgroundColor: "action.hover",
        textAlign: "center",
    },
};

/** "Add a comment" for signed-in readers; a sign-in prompt for everyone else. */
export const CommentComposer = ({ slug }: CommentComposerType) => {
    const intl = useIntl();
    const location = useLocation();
    const { data: user, isPending } = useSession();
    const create = useCreateComment(slug);
    const [body, setBody] = useState("");

    const trimmed = body.trim();
    const tooLong = body.length > COMMENT_MAX_LENGTH;

    if (isPending) {
        return null;
    }

    if (!user) {
        return (
            <Box sx={{ ...stylingClass.container, ...stylingClass.prompt }}>
                <Typography variant="body2">
                    <Link to={loginPathFor(location.pathname + location.search)}>
                        {intl.formatMessage({ id: "login_title" })}
                    </Link>{" "}
                    {intl.formatMessage({ id: "comment_sign_in_prompt" })}
                </Typography>
            </Box>
        );
    }

    const submit = () => {
        if (!trimmed || tooLong) {
            return;
        }
        create.mutate({ body: trimmed }, { onSuccess: () => setBody("") });
    };

    return (
        <Box
            component="form"
            noValidate
            sx={stylingClass.container}
            onSubmit={(event) => {
                event.preventDefault();
                submit();
            }}
        >
            <TextField
                fullWidth
                multiline
                minRows={3}
                value={body}
                onChange={(event) => setBody(event.target.value)}
                label={intl.formatMessage({ id: "comment_add_label" })}
                error={tooLong}
                helperText={intl.formatMessage(
                    { id: "character_count" },
                    { count: body.length, max: COMMENT_MAX_LENGTH },
                )}
            />
            {create.isError && (
                <Alert severity="error" sx={stylingClass.alert}>
                    {getErrorMessage(intl, create.error)}
                </Alert>
            )}
            <Box sx={stylingClass.actions}>
                <Button
                    type="submit"
                    variant="contained"
                    loading={create.isPending}
                    disabled={!trimmed || tooLong}
                >
                    {intl.formatMessage({ id: "comment_submit" })}
                </Button>
            </Box>
        </Box>
    );
};
