import { IntlProvider } from "react-intl";
import { RouterProvider } from "react-router-dom";
import { router } from "./util/routing";
import * as messages from "./lang/en.json";
import { ThemeProvider } from "@mui/material";
import { defaultTheme } from "./theme/default";
import { HelmetProvider } from "react-helmet-async";

function App() {
    return (
        <IntlProvider messages={messages} locale="en" defaultLocale="en">
            <ThemeProvider theme={defaultTheme}>
                <HelmetProvider>
                    <RouterProvider router={router} />
                </HelmetProvider>
            </ThemeProvider>
        </IntlProvider>
    );
}

export default App;
