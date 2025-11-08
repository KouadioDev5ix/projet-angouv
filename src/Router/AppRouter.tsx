import { createHashRouter } from "react-router-dom";
import LoginPage from "../Pages/LoginPage/LoginPage";

export const AppRouter = createHashRouter([
  {
    path: "/",
    element: <LoginPage />,
  },
]);
