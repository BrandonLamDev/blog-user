import { useIntl } from "react-intl";

const Header = () => {
  const intl = useIntl();
  return <>{intl.formatMessage({ id: "header" })}</>;
};

export default Header;
