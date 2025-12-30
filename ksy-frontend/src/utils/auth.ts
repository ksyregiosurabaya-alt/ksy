import { internalLoginPath } from "./constants";

export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

export const logout = () => {
  localStorage.removeItem("token");
  window.location.href = internalLoginPath;
};
