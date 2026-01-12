import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/Button';
import { content } from '../../data/content';
import './Header.css';

export const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <header className="header">
            <div className="container header__container">
                <Link to="/" className="header__logo">
                    <ShieldCheck className="text-gold" size={32} />
                    <span className="header__brand">{content.brand.name}</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="header__nav hidden-mobile">
                    <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Inicio</NavLink>
                    <NavLink to="/services" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Servicios</NavLink>
                    <NavLink to="/how-it-works" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Cómo Funciona</NavLink>
                    <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Contacto</NavLink>
                </nav>

                <div className="header__actions hidden-mobile">
                    <Button variant="outline" size="sm" as={Link} to="/contact">Agendar</Button>
                    <Button variant="primary" size="sm" as={Link} to="/services">Ver Planes</Button>
                </div>

                {/* Mobile Toggle */}
                <button className="header__toggle hidden-desktop" onClick={toggleMenu}>
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Menu Overlay */}
                {isMenuOpen && (
                    <div className="mobile-menu">
                        <nav className="mobile-menu__nav">
                            <NavLink to="/" onClick={toggleMenu} className="mobile-nav-link">Inicio</NavLink>
                            <NavLink to="/services" onClick={toggleMenu} className="mobile-nav-link">Servicios</NavLink>
                            <NavLink to="/how-it-works" onClick={toggleMenu} className="mobile-nav-link">Cómo Funciona</NavLink>
                            <NavLink to="/contact" onClick={toggleMenu} className="mobile-nav-link">Contacto</NavLink>
                            <div className="mobile-menu__actions">
                                <Button variant="primary" as={Link} to="/services" onClick={toggleMenu} className="btn--full">Ver Planes</Button>
                                <Button variant="outline" as={Link} to="/contact" onClick={toggleMenu} className="btn--full">Agendar Llamada</Button>
                            </div>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
};
