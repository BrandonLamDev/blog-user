import type { IntlShape } from "react-intl";
import { isApiError } from "../api";

const hasMessage = (intl: IntlShape, id: string) => intl.messages[id] !== undefined;

/**
 * The message to show for a failed call: `error_<code>` from en.json when it exists, otherwise
 * `error_generic`. A 429 includes the wait time when the browser could read `Retry-After`.
 */
export const getErrorMessage = (intl: IntlShape, error: unknown): string => {
    if (!isApiError(error)) {
        return intl.formatMessage({ id: "error_generic" });
    }
    if (error.code === "rate_limited" && error.retryAfterSeconds !== null) {
        return intl.formatMessage(
            { id: "error_rate_limited_seconds" },
            { seconds: error.retryAfterSeconds },
        );
    }
    const id = `error_${error.code}`;
    return hasMessage(intl, id)
        ? intl.formatMessage({ id })
        : intl.formatMessage({ id: "error_generic" });
};

/**
 * The server's error for one form field (keys are camelCase request fields), if any. When the
 * error is about that field alone and en.json has a message for its code (`username_taken`), that
 * message is used; otherwise the server's own text.
 */
export const getFieldError = (
    intl: IntlShape,
    error: unknown,
    field: string,
): string | undefined => {
    if (!isApiError(error)) {
        return undefined;
    }
    const messages = error.fieldErrors[field];
    if (!messages || messages.length === 0) {
        return undefined;
    }
    const id = `error_${error.code}`;
    return Object.keys(error.fieldErrors).length === 1 && hasMessage(intl, id)
        ? intl.formatMessage({ id })
        : messages[0];
};

/**
 * The form-level message for a failed submit: nothing when the error is already shown on one of
 * the form's fields, otherwise `getErrorMessage`.
 */
export const getFormError = (
    intl: IntlShape,
    error: unknown,
    fields: string[],
): string | undefined => {
    if (!error) {
        return undefined;
    }
    if (isApiError(error) && fields.some((field) => error.fieldErrors[field]?.length)) {
        return undefined;
    }
    return getErrorMessage(intl, error);
};
