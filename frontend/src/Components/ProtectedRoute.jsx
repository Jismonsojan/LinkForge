import { Navigate } from "react-router";
import { useAuth } from "../hooks/useAuth";

const ProtectedRoute = ({ children }) => {
  const { isSignedIn } = useAuth();

   return isSignedIn ? children : <Navigate to="/auth" replace />;
};

export default ProtectedRoute;