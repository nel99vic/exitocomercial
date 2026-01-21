
import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';
import {
    LayoutDashboard,
    Ticket,
    Calendar,
    Users,
    Settings,
    LogOut
} from 'lucide-react';

export const DashboardLayout = () => {
    const { user, signOut } = useAuth();
    const location = useLocation();
    const isAdmin = user?.user_metadata?.role === 'admin';

    const customerLinks = [
        { path: '/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
        { path: '/dashboard/tickets', icon: <Ticket size={20} />, label: 'Tickets' },
        { path: '/dashboard/calendar', icon: <Calendar size={20} />, label: 'Calendario' },
    ];

    const adminLinks = [
        { path: '/admin', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
        { path: '/admin/clients', icon: <Users size={20} />, label: 'Clientes' },
        { path: '/admin/tickets', icon: <Ticket size={20} />, label: 'Tickets' },
        { path: '/admin/calendar', icon: <Calendar size={20} />, label: 'Calendario' },
    ];

    const links = isAdmin ? adminLinks : customerLinks;

    const isActive = (path) => {
        return location.pathname === path || location.pathname.startsWith(path + '/');
    };

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-lg">
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-blue-600">
                        {isAdmin ? 'Admin Panel' : 'Mi Dashboard'}
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                        {user?.email}
                    </p>
                </div>

                <nav className="mt-6">
                    {links.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`flex items-center space-x-3 px-6 py-3 transition-colors ${isActive(link.path)
                                    ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600'
                                    : 'text-gray-700 hover:bg-gray-50'
                                }`}
                        >
                            {link.icon}
                            <span>{link.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="absolute bottom-0 w-64 p-6">
                    <button
                        onClick={signOut}
                        className="flex items-center space-x-3 text-gray-700 hover:text-red-600 transition-colors w-full"
                    >
                        <LogOut size={20} />
                        <span>Cerrar Sesión</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8">
                <Outlet />
            </main>
        </div>
    );
};
