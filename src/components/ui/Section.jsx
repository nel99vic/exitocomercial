import React from 'react';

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
