import { createBrowserRouter } from "react-router-dom";
import { ContainerWrapper } from "../container/ContainerWrapper";
import { RequireAuth } from "../container/RequireAuth";
import { RequireGuest } from "../container/RequireGuest";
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
                path: "post/:slug",
                lazy: async () => ({ Component: (await import("../view/Post")).Post }),
            },
            {
                path: "author/:id",
                lazy: async () => ({ Component: (await import("../view/Author")).Author }),
            },
            {
                path: "about-us",
                lazy: async () => ({ Component: (await import("../view/AboutUs")).AboutUs }),
            },
            {
                path: "contact-us",
                lazy: async () => ({ Component: (await import("../view/ContactUs")).ContactUs }),
            },
            {
                // Sign-in and sign-up: signed-out only. Once signed in, go to ?next= or home.
                element: <RequireGuest />,
                children: [
                    {
                        path: "login",
                        lazy: async () => ({ Component: (await import("../view/Login")).Login }),
                    },
                    {
                        path: "register",
                        lazy: async () => ({ Component: (await import("../view/Register")).Register }),
                    },
                ],
            },
            {
                // Signed-in only. Signed out, go to /login?next=<this page>.
                element: <RequireAuth />,
                children: [
                    {
                        path: "account",
                        lazy: async () => ({ Component: (await import("../view/Account")).Account }),
                    },
                ],
            },
            {
                path: "*",
                lazy: async () => ({ Component: (await import("../view/NotFound")).NotFound }),
            },
        ],
    },
]);
