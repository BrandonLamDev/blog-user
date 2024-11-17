import { useIntl } from "react-intl";
import PageContainer from "../container/PageContainer";

const Home = () => {
	const intl = useIntl();
	return (
		<PageContainer>
			<>{intl.formatMessage({ id: "home" })}</>
		</PageContainer>
	);
};

export default Home;
