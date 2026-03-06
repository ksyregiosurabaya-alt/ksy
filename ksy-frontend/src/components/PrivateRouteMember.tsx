import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";
import { memberLoginPath } from "../utils/constants";

const PrivateRouteMember = ({ children }: React.PropsWithChildren) => {
  return isAuthenticated() ? children : <Navigate to={memberLoginPath} />;
};

export default PrivateRouteMember;
