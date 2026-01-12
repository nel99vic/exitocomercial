import React from 'react';
import { Link } from 'react-router-dom';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { Packages } from '../components/sections/Packages';
import { FAQ } from '../components/sections/FAQ';
import { useSEO } from '../hooks/useSEO';

export const Services = () => {
    useSEO("Servicios y Planes", "Paquetes de construcción de crédito comercial desde $297. Starter, Growth y Elite.");
    return (
        <div className="page-services">
            <Section className="section-header text-center pt-24 pb-12">
                <h1 className="text-5xl font-bold mb-6">Nuestros Servicios</h1>
                <p className="text-xl text-secondary max-w-2xl mx-auto">
                    Programas diseñados para llevar tu negocio de 0 a financiable en tiempo récord.
                </p>
            </Section>

            <Packages />

            <Section className="text-center">
                <h2 className="text-3xl font-bold mb-6">¿No sabes cuál elegir?</h2>
                <p className="mb-8 text-secondary">Agenda una llamada de consultoría gratuita para evaluar tu situación.</p>
                <Button variant="outline" size="lg" as={Link} to="/contact">Agendar Llamada</Button>
            </Section>

            <FAQ />
        </div>
    );
};
