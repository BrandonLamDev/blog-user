import { useIntl } from "react-intl";
import { Header } from "../components";

const Home = () => {
  const intl = useIntl();
  return (
    <>
      <Header />
      {intl.formatMessage({ id: "home" })}
    </>
  );
};

export default Home;
