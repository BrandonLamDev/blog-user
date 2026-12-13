import { createBrowserRouter } from "react-router-dom";
import { ContainerWrapper } from "../container/ContainerWrapper";
import { ErrorPage } from "../view/ErrorPage";

// Pages are lazy-loaded so each one is split into its own chunk and only
// downloaded when its route is visited. The layout and error page stay eager.
export const router = createBrowserRouter([
    {
        path: "/",
        element: <ContainerWrapper />,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                lazy: async () => ({ Component: (await import("../view/Home")).Home }),
            },
            {
                path: "post/:blogId",
                lazy: async () => ({ Component: (await import("../view/Post")).Post }),
            },
            {
                path: "about-us",
                lazy: async () => ({ Component: (await import("../view/AboutUs")).AboutUs }),
            },
            {
                path: "contact-us",
                lazy: async () => ({ Component: (await import("../view/ContactUs")).ContactUs }),
            },
        ],
    },
]);
