import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import './StickyMobileBar.css';

export const StickyMobileBar = () => {
    return (
        <div className="sticky-bar hidden-desktop">
            <div className="sticky-bar__container">
                <Button variant="outline" size="sm" as={Link} to="/contact" className="sticky-bar__btn">
                    Agendar
                </Button>
                <Button variant="primary" size="sm" as={Link} to="/services" className="sticky-bar__btn">
                    Ver Planes
                </Button>
            </div>
        </div>
    );
};
