import { IntlProvider } from "react-intl";
import { RouterProvider } from "react-router-dom";
import { router } from "./util/routing";
import * as messages from "./lang/en.json";
import { ThemeProvider } from "@mui/material";
import { defaultTheme } from "./theme/default";

function App() {
    return (
        <IntlProvider messages={messages} locale="en" defaultLocale="en">
            <ThemeProvider theme={defaultTheme}>
                <RouterProvider router={router} />
            </ThemeProvider>
        </IntlProvider>
    );
}

export default App;
