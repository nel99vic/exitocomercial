import React from 'react';
import { Link } from 'react-router-dom';
import { content } from '../../data/content';
import './Footer.css';

export const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__grid">
                    <div className="footer__col">
                        <h3 className="footer__logo">{content.brand.name}</h3>
                        <p className="footer__tagline">{content.brand.tagline}</p>
                    </div>
                    <div className="footer__col">
                        <h4>Enlaces</h4>
                        <div className="footer__links">
                            <Link to="/services">Servicios</Link>
                            <Link to="/how-it-works">Cómo Funciona</Link>
                            <Link to="/contact">Contacto</Link>
                        </div>
                    </div>
                    <div className="footer__col">
                        <h4>Legal</h4>
                        <div className="footer__links">
                            {content.footer.links.map((link, idx) => (
                                <Link key={idx} to={link.to}>{link.label}</Link>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="footer__legal">
                    <p className="footer__disclaimer">{content.footer.disclaimer}</p>
                    <p className="footer__copyright">
                        &copy; {new Date().getFullYear()} {content.brand.name}. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
};
