import { useIntl } from "react-intl";
import { PageTitle } from "../components";

export const ContactUs = () => {
    const intl = useIntl();
    return (
        <div>
            <PageTitle title={intl.formatMessage({ id: "title_contact_us" })} />
            {intl.formatMessage({ id: "title_contact_us" })}
        </div>
    );
};
