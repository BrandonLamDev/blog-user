import { createBrowserRouter } from "react-router-dom";
import Home from "../view/Home";
import AboutUs from "../view/AboutUs";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/AboutUs",
    element: <AboutUs />,
  },
]);
