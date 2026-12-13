import { useIntl } from "react-intl";
import { PageTitle } from "../components";

export const AboutUs = () => {
    const intl = useIntl();
    return (
        <>
            <PageTitle title={intl.formatMessage({ id: "title_about_us" })} />
            {intl.formatMessage({ id: "about_us" })}
        </>
    );
};
