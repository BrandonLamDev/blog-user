import { createBrowserRouter } from "react-router-dom";
import { Home } from "../view/Home";
import { AboutUs } from "../view/AboutUs";
import { ContainerWrapper } from "../container/ContainerWrapper";
import { ErrorPage } from "../view/ErrorPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <ContainerWrapper />,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "about-us",
                element: <AboutUs />,
            },
        ],
    },
]);
