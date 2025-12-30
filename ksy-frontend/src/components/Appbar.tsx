import {
  AppBar,
  Container,
  IconButton,
  Toolbar,
  Typography,
} from "@mui/material";
import { Menu as MenuIcon } from "@mui/icons-material";
import { drawerWidth } from "../utils/constants";

interface AppbarProps {
  handleDrawerToggle: () => void;
}

export const Appbar = ({ handleDrawerToggle }: AppbarProps) => (
  <AppBar
    position="fixed"
    sx={{
      width: { sm: `calc(100% - ${drawerWidth}px)` },
      ml: { sm: `${drawerWidth}px` },
      boxShadow: "none",
      bgcolor: "background.primary",
      color: "text.primary",
    }}
  >
    <Container className="flex justify-between">
      <Toolbar>
        <IconButton
          color="secondary"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{ mr: 2, display: { sm: "none" } }}
        >
          <MenuIcon />
        </IconButton>
        <Typography className="text-white" fontWeight="bold">
          Komunitas Sahabat Yesus St. Ignatius
        </Typography>
      </Toolbar>
    </Container>
  </AppBar>
);
