import { useIntl } from "react-intl";
import { Header } from "../components";

const AboutUs = () => {
  const intl = useIntl();
  return (
    <>
      <Header />
      {intl.formatMessage({ id: "about_us" })}
    </>
  );
};

export default AboutUs;
