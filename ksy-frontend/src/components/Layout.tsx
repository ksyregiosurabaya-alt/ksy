import { Box, Card, Toolbar } from "@mui/material";
import { Sidebar } from "./Sidebar";
import { drawerWidth } from "../utils/constants";
import {
  CustomBreadcrumbs,
  type BreadcrumbsItemProps,
} from "./CustomBreadcrumbs";

export const Layout = ({
  breadcrumbItems,
  children,
}: { breadcrumbItems?: BreadcrumbsItemProps[] } & React.PropsWithChildren) => (
  <Box className="flex">
    <Sidebar />
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        p: 3,
        width: { sm: `calc(100% - ${drawerWidth}px)` },
        bgcolor: "info.light",
        minHeight: "100vh",
      }}
    >
      <Toolbar />
      {breadcrumbItems?.length && <CustomBreadcrumbs items={breadcrumbItems} />}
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
