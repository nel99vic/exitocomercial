
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthProvider';
import { Menu, X, User, LogOut } from 'lucide-react';

export const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { user, signOut } = useAuth();
    const navigate = useNavigate();

    const handleSignOut = async () => {
        await signOut();
        navigate('/');
    };

    const navigation = [
        { name: 'Inicio', path: '/' },
        { name: 'Servicios', path: '/services' },
        { name: 'Cómo Funciona', path: '/how-it-works' },
        { name: 'Contacto', path: '/contact' },
    ];

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <nav className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="text-2xl font-bold text-blue-600">
                        VoidZenith
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navigation.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className="text-gray-700 hover:text-blue-600 transition-colors"
                            >
                                {item.name}
                            </Link>
                        ))}

                        {user ? (
                            <div className="flex items-center space-x-4">
                                <Link
                                    to="/dashboard"
                                    className="flex items-center space-x-2 text-gray-700 hover:text-blue-600"
                                >
                                    <User size={20} />
                                    <span>Dashboard</span>
                                </Link>
                                <button
                                    onClick={handleSignOut}
                                    className="flex items-center space-x-2 text-gray-700 hover:text-red-600"
                                >
                                    <LogOut size={20} />
                                    <span>Salir</span>
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/auth"
                                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                Iniciar Sesión
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden mt-4 pb-4 space-y-4">
                        {navigation.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className="block text-gray-700 hover:text-blue-600 transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}
                        {user ? (
                            <>
                                <Link
                                    to="/dashboard"
                                    className="block text-gray-700 hover:text-blue-600"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Dashboard
                                </Link>
                                <button
                                    onClick={() => {
                                        handleSignOut();
                                        setIsMenuOpen(false);
                                    }}
                                    className="block w-full text-left text-gray-700 hover:text-red-600"
                                >
                                    Salir
                                </button>
                            </>
                        ) : (
                            <Link
                                to="/auth"
                                className="block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 text-center"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Iniciar Sesión
                            </Link>
                        )}
                    </div>
                )}
            </nav>
        </header>
    );
};
