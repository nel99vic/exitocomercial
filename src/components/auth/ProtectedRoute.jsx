
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthProvider';

export const ProtectedRoute = ({ roles = [] }) => {
    const { user, loading } = useAuth();

    // Show loading state
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                    <p className="text-gray-600">Cargando...</p>
                </div>
            </div>
        );
    }

    // Not authenticated
    if (!user) {
        return <Navigate to="/auth" replace />;
    }

    // Check role if specified
    if (roles.length > 0) {
        const userRole = user.user_metadata?.role || 'customer';

        if (!roles.includes(userRole)) {
            // Redirect to appropriate dashboard based on role
            if (userRole === 'admin') {
                return <Navigate to="/admin" replace />;
            }
            return <Navigate to="/dashboard" replace />;
        }
    }

    return <Outlet />;
};
