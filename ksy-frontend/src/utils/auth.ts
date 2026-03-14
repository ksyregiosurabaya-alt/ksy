import { homePath, internalLoginPath } from "../constants/navigation";

export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

export const isMemberAuthenticated = () => {
  return !!localStorage.getItem("tokenMember");
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userId");
  window.location.href = internalLoginPath;
};

export const logoutMember = () => {
  localStorage.removeItem("tokenMember");
  localStorage.removeItem("memberName");
  window.location.href = homePath;
};
