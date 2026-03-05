import React from 'react';
import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProfileAlert from './ProfileAlert';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    // Check if user object exists (it might be { token: ..., user: {...} } or just user data)
    const currentUser = user?.user || user;

    if (!currentUser) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (allowedRoles && allowedRoles.length > 0) {
        const userRole = currentUser.role;
        if (!allowedRoles.includes(userRole)) {
            // Redirect based on exact role
            if (userRole === 'admin') {
                return <Navigate to="/admin/dashboard" replace />;
            } else if (userRole === 'employer') {
                return <Navigate to="/employer-dashboard" replace />;
            } else {
                return <Navigate to="/dashboard" replace />;
            }
        }
    }

    return (
        <>
            <ProfileAlert />
            {children ? children : <Outlet />}
        </>
    );
};

export default ProtectedRoute;
