import { PageContainer } from "./PageContainer";
import { Outlet } from "react-router-dom";

export const ContainerWrapper = () => {
    return (
        <PageContainer>
            <Outlet />
        </PageContainer>
    );
};
