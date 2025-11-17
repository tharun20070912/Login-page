import { Navigate } from "react-router-dom";

function ProtectedRoute({ role, children }) {
  const storedRole = localStorage.getItem("role");

  if (!storedRole) return <Navigate to="/" />;

  // Allow Boss and Employee under "admin"
  if (role === "admin" && (storedRole === "Boss" || storedRole === "Employee")) {
    return children;
  }

  // Allow normal users
  if (role === "user" && storedRole === "user") {
    return children;
  }

  return <Navigate to="/unauthorized" />;
}

export default ProtectedRoute;
