import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";
import { memberLoginPath } from "../constants/navigation";

const PrivateRouteMember = ({ children }: React.PropsWithChildren) => {
  return isAuthenticated() ? children : <Navigate to={memberLoginPath} />;
};

export default PrivateRouteMember;
