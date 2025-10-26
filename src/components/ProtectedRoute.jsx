import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();

  if (!token) {
    // Not logged in → redirect to login page
    return <Navigate to="/auth/login" replace />;
  }

  // Logged in → show the requested page
  return children;
};

export default ProtectedRoute;
