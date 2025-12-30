import { Drawer } from "@mui/material";
import { DrawerItem } from "./DrawerItem";
import { drawerWidth } from "../utils/constants";

interface MobileDrawerProps {
  mobileOpen: boolean;
  handleDrawerToggle: () => void;
}

export const MobileDrawer = ({
  mobileOpen,
  handleDrawerToggle,
}: MobileDrawerProps) => (
  <Drawer
    variant="temporary"
    open={mobileOpen}
    onClose={handleDrawerToggle}
    ModalProps={{ keepMounted: true }}
    sx={{
      display: { xs: "block", sm: "none" },
      "& .MuiDrawer-paper": {
        boxSizing: "border-box",
        width: drawerWidth,
        backgroundColor: "background.default",
        color: "white",
      },
    }}
  >
    <DrawerItem />
  </Drawer>
);
