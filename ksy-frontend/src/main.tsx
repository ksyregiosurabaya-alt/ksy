import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "./theme.ts";
import App from "./App.tsx";
import "./index.css";
import { SnackbarProvider } from "./context/Snackbar.tsx";

createRoot(document.getElementById("root")!).render(
  <SnackbarProvider>
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </SnackbarProvider>
);
