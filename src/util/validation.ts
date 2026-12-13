// Client-side checks that mirror blog-backend's rules, for quick feedback. The API still has the
// final say, and its errors are shown on the same fields.

export const USERNAME_PATTERN = /^[a-zA-Z][a-zA-Z0-9_]{2,29}$/;
export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 128;
export const DISPLAY_NAME_MAX_LENGTH = 50;
export const BIO_MAX_LENGTH = 1000;
export const URL_MAX_LENGTH = 2048;
export const EMAIL_MAX_LENGTH = 254;

export const isValidUsername = (value: string) => USERNAME_PATTERN.test(value);

/** Loose on purpose: the backend does the real check. */
export const isValidEmail = (value: string) =>
    value.length <= EMAIL_MAX_LENGTH && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const isValidPassword = (value: string) =>
    value.length >= PASSWORD_MIN_LENGTH && value.length <= PASSWORD_MAX_LENGTH;

export const isValidHttpUrl = (value: string) => {
    if (value.length > URL_MAX_LENGTH) {
        return false;
    }
    try {
        const url = new URL(value);
        return url.protocol === "http:" || url.protocol === "https:";
    } catch {
        return false;
    }
};

export const COMMENT_MAX_LENGTH = 2000;
