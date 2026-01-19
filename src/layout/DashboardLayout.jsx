import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import {
    LayoutDashboard,
    FileText,
    MessageSquare,
    Settings,
    LogOut,
    Menu,
    X,
    Users,
    Briefcase,
    Calendar
} from 'lucide-react';
import { Button } from '../components/ui/Button';

export const DashboardLayout = () => {
    const { role, signOut, user } = useAuth();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const location = useLocation();

    const isAdmin = role === 'admin';

    const customerLinks = [
        { path: '/dashboard', label: 'Inicio', icon: LayoutDashboard },
        { path: '/dashboard/onboarding', label: 'Onboarding', icon: FileText },
        { path: '/dashboard/tickets', label: 'Soporte', icon: MessageSquare },
        { path: '/dashboard/calendar', label: 'Citas', icon: Calendar },
        { path: '/dashboard/documents', label: 'Entregables', icon: Briefcase },
    ];

    const adminLinks = [
        { path: '/admin', label: 'CRM', icon: LayoutDashboard },
        { path: '/admin/clients', label: 'Clientes', icon: Users },
        { path: '/admin/tickets', label: 'Tickets Globales', icon: MessageSquare },
        { path: '/admin/calendar', label: 'Agenda', icon: Calendar },
        { path: '/admin/settings', label: 'Configuración', icon: Settings },
    ];

    const links = isAdmin ? adminLinks : customerLinks;

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    return (
        <div className="min-h-screen bg-background flex">
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
                fixed md:static inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-200 ease-in-out
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            `}>
                <div className="p-6 h-full flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <Link to="/" className="text-xl font-bold bg-gradient-to-r from-gold to-yellow-500 bg-clip-text text-transparent">
                            Éxito Comercial
                        </Link>
                        <button className="md:hidden" onClick={toggleSidebar}>
                            <X size={24} />
                        </button>
                    </div>

                    <div className="mb-6">
                        <div className="text-xs uppercase text-muted-foreground mb-2 font-semibold">
                            {isAdmin ? 'ADMINISTRADOR' : 'CLIENTE'}
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-secondary/10 rounded-lg">
                            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                                {user?.email?.charAt(0).toUpperCase()}
                            </div>
                            <div className="overflow-hidden">
                                <div className="text-sm font-medium truncate">{user?.email}</div>
                            </div>
                        </div>
                    </div>

                    <nav className="flex-1 space-y-2">
                        {links.map((link) => {
                            const Icon = link.icon;
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${isActive
                                        ? 'bg-primary text-primary-foreground'
                                        : 'hover:bg-accent text-secondary'
                                        }`}
                                    onClick={() => setIsSidebarOpen(false)}
                                >
                                    <Icon size={20} />
                                    <span>{link.label}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="pt-6 border-t border-border">
                        <Button
                            variant="ghost"
                            className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-400/10"
                            onClick={signOut}
                        >
                            <LogOut size={20} className="mr-3" />
                            Cerrar Sesión
                        </Button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
                <header className="md:hidden h-16 bg-card border-b border-border flex items-center px-4 justify-between">
                    <button onClick={toggleSidebar}>
                        <Menu size={24} />
                    </button>
                    <span className="font-bold">Panel</span>
                    <div className="w-6" /> {/* Spacer */}
                </header>

                <div className="flex-1 overflow-auto p-4 md:p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};
