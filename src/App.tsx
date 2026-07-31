import { Outlet } from "react-router-dom";
import { ThemeProvider } from "./theme";

export function App() {
  return (
    <ThemeProvider>
      <Outlet />
    </ThemeProvider>
  );
}
