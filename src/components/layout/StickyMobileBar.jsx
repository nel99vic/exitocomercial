import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import './StickyMobileBar.css';

export const StickyMobileBar = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show after scrolling a bit to avoid cluttering initial view, or just always show.
            // Prompt says "Sticky bottom bar en móvil".
            // Let's show it always on mobile effectively.
            if (window.scrollY > 100) {
                setIsVisible(true);
            } else {
                setIsVisible(true); // Always visible for now as per "Sticky" requirement usually implies always there or after hero.
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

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
