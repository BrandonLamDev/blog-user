import {
    Alert,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
} from "@mui/material";
import { useIntl } from "react-intl";

export type ConfirmDialogType = {
    open: boolean;
    title: string;
    message: string;
    /** Label of the confirming button, e.g. "Delete". */
    confirmLabel: string;
    onConfirm: () => void;
    onClose: () => void;
    /** Shows a spinner on the confirm button and keeps the dialog open. */
    loading?: boolean;
    /** Shown above the buttons when the action failed. */
    error?: string;
};

/** Asks before a destructive action. */
export const ConfirmDialog = ({
    open,
    title,
    message,
    confirmLabel,
    onConfirm,
    onClose,
    loading = false,
    error,
}: ConfirmDialogType) => {
    const intl = useIntl();
    return (
        <Dialog open={open} onClose={loading ? undefined : onClose} aria-labelledby="confirm-title">
            <DialogTitle id="confirm-title">{title}</DialogTitle>
            <DialogContent>
                <DialogContentText>{message}</DialogContentText>
                {error && <Alert severity="error">{error}</Alert>}
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} disabled={loading}>
                    {intl.formatMessage({ id: "action_cancel" })}
                </Button>
                <Button color="error" variant="contained" onClick={onConfirm} loading={loading}>
                    {confirmLabel}
                </Button>
            </DialogActions>
        </Dialog>
    );
};
