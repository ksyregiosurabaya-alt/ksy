import Button from "@mui/material/Button";
import { Link } from "react-router-dom";
import { isMemberAuthenticated, logoutMember } from "../utils/auth";
import { memberLoginPath } from "../constants/navigation";

export const AuthButton = () => (
  <Button
    color="secondary"
    variant="contained"
    size="large"
    component={Link}
    to={isMemberAuthenticated() ? "/" : memberLoginPath}
    onClick={() => isMemberAuthenticated() && logoutMember()}
    sx={{ borderRadius: "100px" }}
  >
    {isMemberAuthenticated() ? "KELUAR" : "MASUK"}
  </Button>
);
