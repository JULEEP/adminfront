import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ allowedRoles = [], requiredProduct = null }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>; // Or a proper loading spinner
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Role check
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    // If user is logged in but doesn't have the role, redirect to their dashboard or home
    return <Navigate to="/" replace />;
  }

  // Product Access check
  if (requiredProduct && user.role !== 'admin') {
     // Admin usually has access to everything, but if strict check is needed remove user.role !== 'admin'
     if (!user.accessibleProducts || !user.accessibleProducts.includes(requiredProduct)) {
         return <Navigate to="/dashboard" replace />;
     }
  }

  return <Outlet />;
};

export default ProtectedRoute;
