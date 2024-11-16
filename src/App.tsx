import { IntlProvider } from "react-intl";
import { RouterProvider } from "react-router-dom";
import { router } from "./util/routing";
import * as messages from "./lang/en.json";

function App() {
  return (
    <IntlProvider messages={messages} locale="en" defaultLocale="en">
      <RouterProvider router={router} />
    </IntlProvider>
  );
}

export default App;
