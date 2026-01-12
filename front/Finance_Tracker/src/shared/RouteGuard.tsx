import { Navigate, Outlet } from "react-router-dom";

const hasToken = () => {
  return Boolean(localStorage.getItem("token"));
};

export default function RouteGuard() {
  return hasToken() ? <Outlet /> : <Navigate to="/signin" replace />;
}
