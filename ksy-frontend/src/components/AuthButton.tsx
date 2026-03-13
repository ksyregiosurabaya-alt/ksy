import Button from "@mui/material/Button";
import { memberLoginPath } from "../utils/constants";
import { Link } from "react-router-dom";
import { isMemberAuthenticated, logoutMember } from "../utils/auth";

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
