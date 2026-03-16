import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    background: {
      default: "#3A3D42",
    },
    primary: {
      main: "#D12648",
      light: "#f2f2f2",
    },
    secondary: {
      main: "#F4BD63",
      light: "#FCEE06",
    },
    info: {
      main: "#ffffff",
      dark: "#1D2025",
      light: "#E6E6E6",
    },
    text: {
      primary: "#1D2025",
      secondary: "#3A3D42",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          fontWeight: 700,
        },
      },
    },
  },
});

export default theme;
