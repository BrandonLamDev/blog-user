import { createBrowserRouter } from "react-router-dom";
import { Home } from "../view/Home";
import { AboutUs } from "../view/AboutUs";
import { ContainerWrapper } from "../container/ContainerWrapper";
import { ErrorPage } from "../view/ErrorPage";
import { Post } from "../view/Post";
import { ContactUs } from "../view/ContactUs";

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
                path: "post/:blogId",
                element: <Post />,
            },
            {
                path: "about-us",
                element: <AboutUs />,
            },
            {
                path: "contact-us",
                element: <ContactUs />,
            },
        ],
    },
]);
