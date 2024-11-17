import { useIntl } from "react-intl";
import PageContainer from "../container/PageContainer";

const AboutUs = () => {
  const intl = useIntl();
  return (
    <PageContainer pageName="about_us">
			<>{intl.formatMessage({ id: "about_us" })}</>
		</PageContainer>
  );
};

export default AboutUs;
