import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";
import { internalLoginPath } from "../constants/navigation";

const PrivateRouteInternal = ({ children }: React.PropsWithChildren) => {
  return isAuthenticated() ? children : <Navigate to={internalLoginPath} />;
};

export default PrivateRouteInternal;
