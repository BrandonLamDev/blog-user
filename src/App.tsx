import { IntlProvider } from "react-intl";
import { RouterProvider } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { router } from "./util/routing";
import * as messages from "./lang/en.json";
import { ThemeProvider } from "@mui/material";
import { defaultTheme } from "./theme/default";
import { HelmetProvider } from "react-helmet-async";
import { queryClient } from "./api";

function App() {
    return (
        <IntlProvider messages={messages} locale="en" defaultLocale="en">
            <QueryClientProvider client={queryClient}>
                <ThemeProvider theme={defaultTheme}>
                    <HelmetProvider>
                        <RouterProvider router={router} />
                    </HelmetProvider>
                </ThemeProvider>
                {/* Left out of production builds automatically. */}
                <ReactQueryDevtools initialIsOpen={false} />
            </QueryClientProvider>
        </IntlProvider>
    );
}

export default App;
