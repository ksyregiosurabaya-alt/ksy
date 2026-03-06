import {
  AppBar,
  Container,
  IconButton,
  Toolbar,
  Typography,
} from "@mui/material";
import Menu from "@mui/icons-material/Menu";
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
    }}
  >
    <Container className="flex justify-between">
      <Toolbar>
        <IconButton
          color="info"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{ mr: 2, display: { sm: "none" } }}
        >
          <Menu />
        </IconButton>
        <Typography className="text-white" fontWeight="bold">
          Komunitas Sahabat Yesus St. Ignatius
        </Typography>
      </Toolbar>
    </Container>
  </AppBar>
);
