import React from 'react';
import { Section } from '../ui/Section';

export const LegalLayout = ({ title, children }) => {
    return (
        <Section className="section-padding legal-page">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold mb-8">{title}</h1>
                <div className="prose prose-invert max-w-none text-secondary">
                    {children}
                    {/* Placeholder content generator if children is empty */}
                    {!children && (
                        <>
                            <p>Última actualización: {new Date().toLocaleDateString()}</p>
                            <p>Esta es una página de ejemplo para {title}. Aquí iría el texto legal completo.</p>
                            <h3>1. Introducción</h3>
                            <p>Bienvenido a Éxito Comercial ("Nosotros", "Nuestro")...</p>
                            <h3>2. Uso del Sitio</h3>
                            <p>Al acceder a este sitio web, usted acepta estar sujeto a estos términos de servicio...</p>
                        </>
                    )}
                </div>
            </div>
        </Section>
    );
};
