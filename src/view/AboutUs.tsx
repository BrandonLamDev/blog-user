import { useIntl } from "react-intl";

export const AboutUs = () => {
    const intl = useIntl();
    return <>{intl.formatMessage({ id: "about_us" })}</>;
};
