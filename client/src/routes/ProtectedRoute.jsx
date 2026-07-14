import { Navigate } from "react-router-dom";
import { AppDataContext } from "../context/AppDataContext";
import { useContext } from "react";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, authLoading } = useContext(AppDataContext);
  console.log(isAuthenticated);
  if (authLoading) {
    return <p>loading</p>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
