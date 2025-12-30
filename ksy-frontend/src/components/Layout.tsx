import { Box, Card, Toolbar } from "@mui/material";
import { Sidebar } from "./Sidebar";
import { drawerWidth } from "../utils/constants";

export const Layout = ({ children }: React.PropsWithChildren) => (
  <Box className="flex">
    <Sidebar />
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        p: 3,
        width: { sm: `calc(100% - ${drawerWidth}px)` },
        bgcolor: "background.paper",
        minHeight: "100vh",
      }}
    >
      <Toolbar />
      <Card className="w-full h-max p-4" variant="outlined">
        {children}
      </Card>
    </Box>
  </Box>
);
