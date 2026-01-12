import React from 'react';
import { Link } from 'react-router-dom';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { XCircle } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export const Cancel = () => {
    useSEO("Pago Cancelado", "Hubo un problema con tu pago. Intenta nuevamente o contáctanos.");

    return (
        <div className="page-cancel">
            <Section className="section-padding text-center">
                <div className="inline-flex items-center justify-center p-4 bg-red-500/10 rounded-full mb-6">
                    <XCircle size={48} className="text-red-500" />
                </div>
                <h1 className="text-3xl font-bold mb-4">El pago no fue completado</h1>
                <p className="text-lg text-secondary max-w-lg mx-auto mb-8">
                    Parece que cancelaste el proceso o hubo un error con la tarjeta. No se ha realizado ningún cargo.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Button variant="primary" as={Link} to="/services">
                        Intentar de nuevo
                    </Button>
                    <Button variant="outline" as={Link} to="/contact">
                        Contactar Soporte
                    </Button>
                </div>
            </Section>
        </div>
    );
};
