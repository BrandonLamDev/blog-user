import { useIntl } from "react-intl";

export const ContactUs = () => {
    const intl = useIntl();
    return <div>{intl.formatMessage({ id: "title_contact_us" })}</div>;
};
