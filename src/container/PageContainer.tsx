import { Footer, Header } from "../components";

type PageContainerType = {
    pageName?: string;
    children: JSX.Element;
};

const PageContainer = ({ pageName, children }: PageContainerType) => {
    return (
        <>
            <Header pageName={pageName} />
            {children}
            <Footer />
        </>
    );
};

export default PageContainer;
