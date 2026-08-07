import { createBrowserRouter } from "react-router-dom";
import { App } from "./App";
import { ClubPage } from "./pages/ClubPage";
import { LandingPage } from "./pages/LandingPage";
import { LoginPage } from "./pages/LoginPage";
import { SetPasswordPage } from "./pages/SetPasswordPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "set-password", element: <SetPasswordPage /> },
      { path: "club", element: <ClubPage /> },
    ],
  },
]);
