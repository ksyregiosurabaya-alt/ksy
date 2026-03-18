import { Box, Card, Toolbar } from "@mui/material";
import { Sidebar } from "./Sidebar";
import { CustomBreadcrumbs } from "./CustomBreadcrumbs";
import Loading from "./Loading";

export const Layout = ({ children }: React.PropsWithChildren) => (
  <Box className="flex overflow-y-hidden">
    <Sidebar />
    <Box
      component="main"
      className="w-full overflow-y-hidden"
      sx={{
        bgcolor: "info.light",
        minHeight: "100vh",
      }}
    >
      <Toolbar />
      <Loading />
      <CustomBreadcrumbs />
      <Card
        className="w-full h-max p-4"
        variant="outlined"
        sx={{ minHeight: "100vh" }}
      >
        {children}
      </Card>
    </Box>
  </Box>
);
