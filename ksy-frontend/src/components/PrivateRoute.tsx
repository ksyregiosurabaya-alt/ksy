import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";
import { internalLoginPath } from "../utils/constants";

const PrivateRoute = ({ children }: React.PropsWithChildren) => {
  return isAuthenticated() ? children : <Navigate to={internalLoginPath} />;
};

export default PrivateRoute;
