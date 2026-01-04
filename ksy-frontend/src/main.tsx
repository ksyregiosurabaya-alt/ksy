import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "./theme.ts";
import App from "./App.tsx";
import "./index.css";
import { LoadingProvider, useLoading } from "./context/Loading.tsx";
import { SnackbarProvider } from "./context/Snackbar.tsx";
import { setupAxiosInterceptors } from "./utils/api.ts";

const InitAxios = ({ children }: { children: React.ReactNode }) => {
  const { startLoading, stopLoading } = useLoading();

  setupAxiosInterceptors(startLoading, stopLoading);

  return children;
};

createRoot(document.getElementById("root")!).render(
  <LoadingProvider>
    <SnackbarProvider>
      <InitAxios>
        <BrowserRouter>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <App />
          </ThemeProvider>
        </BrowserRouter>
      </InitAxios>
    </SnackbarProvider>
  </LoadingProvider>
);
