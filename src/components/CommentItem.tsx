import { useState } from "react";
import { Alert, Box, Button, Stack, TextField, Typography } from "@mui/material";
import { DeleteOutlined, EditOutlined, VisibilityOffOutlined } from "@mui/icons-material";
import { useIntl } from "react-intl";
import { type Comment, useDeleteComment, useEditComment } from "../api";
import { theme } from "../theme/util";
import { formatDateTime } from "../util/date";
import { getErrorMessage } from "../util/errors";
import { COMMENT_MAX_LENGTH } from "../util/validation";
import { ConfirmDialog } from "./ConfirmDialog";
import { Link } from "./Link";
import { UserAvatar } from "./UserAvatar";

export type CommentItemType = {
    comment: Comment;
    slug: string;
};

const stylingClass = {
    item: {
        paddingTop: theme.paddingMd,
        paddingBottom: theme.paddingMd,
        borderBottom: 1,
        borderColor: "divider",
    },
    hidden: {
        opacity: 0.7,
    },
    header: {
        alignItems: "center",
    },
    meta: {
        color: "text.secondary",
    },
    body: {
        marginTop: theme.marginSm,
        whiteSpace: "pre-wrap",
        overflowWrap: "anywhere",
    },
    hiddenNote: {
        marginTop: theme.marginSm,
    },
    actions: {
        marginTop: theme.marginXs,
    },
    editor: {
        marginTop: theme.marginSm,
    },
    alert: {
        marginTop: theme.marginSm,
    },
};

/** One comment, with Edit and Delete when the API says the reader may. */
export const CommentItem = ({ comment, slug }: CommentItemType) => {
    const intl = useIntl();
    const edit = useEditComment(slug);
    const remove = useDeleteComment(slug);
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState(comment.body);
    const [confirmOpen, setConfirmOpen] = useState(false);

    const trimmed = draft.trim();
    const tooLong = draft.length > COMMENT_MAX_LENGTH;

    const startEditing = () => {
        setDraft(comment.body);
        edit.reset();
        setEditing(true);
    };

    const save = () => {
        if (!trimmed || tooLong) {
            return;
        }
        if (trimmed === comment.body) {
            setEditing(false);
            return;
        }
        edit.mutate({ id: comment.id, body: trimmed }, { onSuccess: () => setEditing(false) });
    };

    const closeConfirm = () => {
        setConfirmOpen(false);
        remove.reset();
    };

    return (
        <Box
            component="li"
            sx={comment.isHidden ? { ...stylingClass.item, ...stylingClass.hidden } : stylingClass.item}
        >
            <Stack direction="row" spacing={1.5} sx={stylingClass.header}>
                <UserAvatar
                    displayName={comment.author.displayName}
                    avatarUrl={comment.author.avatarUrl}
                    size={32}
                />
                <Box>
                    <Link to={`/author/${comment.author.id}`}>
                        <Typography variant="subtitle2" component="span">
                            {comment.author.displayName}
                        </Typography>
                    </Link>
                    <Typography variant="caption" component="div" sx={stylingClass.meta}>
                        {formatDateTime(intl, comment.createdAt)}
                        {comment.editedAt && ` · ${intl.formatMessage({ id: "comment_edited" })}`}
                    </Typography>
                </Box>
            </Stack>

            {comment.isHidden && (
                <Alert severity="warning" icon={<VisibilityOffOutlined />} sx={stylingClass.hiddenNote}>
                    {intl.formatMessage({ id: "comment_hidden_note" })}
                </Alert>
            )}

            {editing ? (
                <Box sx={stylingClass.editor}>
                    <TextField
                        fullWidth
                        multiline
                        minRows={2}
                        autoFocus
                        value={draft}
                        onChange={(event) => setDraft(event.target.value)}
                        label={intl.formatMessage({ id: "comment_edit_label" })}
                        error={tooLong}
                        helperText={intl.formatMessage(
                            { id: "character_count" },
                            { count: draft.length, max: COMMENT_MAX_LENGTH },
                        )}
                    />
                    {edit.isError && (
                        <Alert severity="error" sx={stylingClass.alert}>
                            {getErrorMessage(intl, edit.error)}
                        </Alert>
                    )}
                    <Stack direction="row" spacing={1} sx={stylingClass.actions}>
                        <Button
                            variant="contained"
                            size="small"
                            onClick={save}
                            loading={edit.isPending}
                            disabled={!trimmed || tooLong}
                        >
                            {intl.formatMessage({ id: "action_save" })}
                        </Button>
                        <Button size="small" onClick={() => setEditing(false)} disabled={edit.isPending}>
                            {intl.formatMessage({ id: "action_cancel" })}
                        </Button>
                    </Stack>
                </Box>
            ) : (
                <Typography variant="body1" sx={stylingClass.body}>
                    {comment.body}
                </Typography>
            )}

            {!editing && (comment.canEdit || comment.canDelete) && (
                <Stack direction="row" spacing={1} sx={stylingClass.actions}>
                    {comment.canEdit && (
                        <Button size="small" startIcon={<EditOutlined />} onClick={startEditing}>
                            {intl.formatMessage({ id: "action_edit" })}
                        </Button>
                    )}
                    {comment.canDelete && (
                        <Button
                            size="small"
                            color="error"
                            startIcon={<DeleteOutlined />}
                            onClick={() => setConfirmOpen(true)}
                        >
                            {intl.formatMessage({ id: "action_delete" })}
                        </Button>
                    )}
                </Stack>
            )}

            <ConfirmDialog
                open={confirmOpen}
                title={intl.formatMessage({ id: "comment_delete_title" })}
                message={intl.formatMessage({ id: "comment_delete_message" })}
                confirmLabel={intl.formatMessage({ id: "action_delete" })}
                loading={remove.isPending}
                error={remove.isError ? getErrorMessage(intl, remove.error) : undefined}
                onClose={closeConfirm}
                onConfirm={() => remove.mutate(comment, { onSuccess: () => setConfirmOpen(false) })}
            />
        </Box>
    );
};
