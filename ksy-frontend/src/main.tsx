import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { StyledEngineProvider, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import theme from "./theme.ts";
import App from "./App.tsx";
import "./index.css";
import { LoadingProvider, useLoading } from "./context/Loading.tsx";
import { SnackbarProvider } from "./context/Snackbar.tsx";
import { setupAxiosInterceptors } from "./utils/api.ts";
import { useEffect } from "react";
import dayjs from "dayjs";
import "dayjs/locale/id";

dayjs.locale("id");

const InitAxios = ({ children }: { children: React.ReactNode }) => {
  const { startLoading, stopLoading } = useLoading();

  useEffect(() => {
    setupAxiosInterceptors(startLoading, stopLoading);
  }, []);

  return children;
};

createRoot(document.getElementById("root")!).render(
  <StyledEngineProvider injectFirst>
    <LocalizationProvider dateAdapter={AdapterDayjs}>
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
    </LocalizationProvider>
  </StyledEngineProvider>,
);
