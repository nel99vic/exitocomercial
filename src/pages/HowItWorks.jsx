import React from 'react';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { PreQualForm } from '../components/features/PreQualForm';
import { useSEO } from '../hooks/useSEO';

export const HowItWorks = () => {
    useSEO("Cómo Funciona", "Nuestro proceso de 4 pasos para separar finanzas y obtener capital.");
    return (
        <div className="page-how-it-works">
            <Section className="section-header text-center pt-24 pb-12">
                <h1 className="text-5xl font-bold mb-6">¿Cómo funciona?</h1>
                <p className="text-xl text-secondary max-w-2xl mx-auto mb-12">
                    Nuestro sistema probado para separar tus finanzas y escalar tu crédito.
                </p>
            </Section>

            <Section background="secondary" className="text-center">
                <h2 className="text-3xl font-bold mb-8">Descubre si calificas ahora</h2>
                <PreQualForm />
            </Section>

            <Section className="py-24">
                {/* Further details could go here */}
                <div className="text-center">
                    <p className="text-secondary mb-8">¿Prefieres hablar con un experto?</p>
                    <Button variant="outline" as={Link} to="/contact">Agendar Llamada</Button>
                </div>
            </Section>
        </div>
    );
};
