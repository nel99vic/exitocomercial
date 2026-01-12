import React from 'react';
import clsx from 'clsx'; // I realized I didn't install clsx, I should just use template literals if not available.
// But wait, I can install it or just use simple string interp.
// I'll stick to simple strings to avoid "Command not found" if I forgot to install it.
// Actually I asked to install 'clsx' in my thought but I didn't add it to the command.
// I'll use simple strings.

export const Section = ({ id, className = '', children, background = 'primary' }) => {
    const bgClass = background === 'secondary' ? 'bg-secondary' : '';
    return (
        <section id={id} className={`section-padding ${bgClass} ${className}`}>
            <div className="container">
                {children}
            </div>
        </section>
    );
};
