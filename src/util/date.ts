import type { IntlShape } from "react-intl";

/** "December 13, 2026" in the reader's locale, or "" when there's no date. */
export const formatDate = (intl: IntlShape, iso: string | null | undefined): string =>
    iso ? intl.formatDate(iso, { dateStyle: "long" }) : "";

/** "Dec 13, 2026, 4:05 PM" in the reader's locale, or "" when there's no date. */
export const formatDateTime = (intl: IntlShape, iso: string | null | undefined): string =>
    iso ? intl.formatDate(iso, { dateStyle: "medium", timeStyle: "short" }) : "";
