import React from 'react';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CheckCircle2 } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

import { useAuth } from '../hooks/useAuth';
import { useEffect } from 'react';

export const Success = () => {
    const { user } = useAuth();
    useSEO("¡Pago Exitoso!", "Gracias por tu compra. Agenda tu onboarding ahora.");

    useEffect(() => {
        if (user) {
            // Trigger Automation (Secretary)
            fetch('/api/on-payment-success', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: user.id,
                    planName: 'Plan Demo', // In real app, get from query params
                    orderId: 'ORD_' + Date.now()
                })
            }).catch(console.error);
        }
    }, [user]);

    return (
        <div className="page-success">
            <Section className="section-padding text-center">
                <div className="inline-flex items-center justify-center p-4 bg-green-500/10 rounded-full mb-6">
                    <CheckCircle2 size={48} className="text-green-500" />
                </div>
                <h1 className="text-4xl font-bold mb-4">¡Gracias por tu compra!</h1>
                <p className="text-xl text-secondary max-w-2xl mx-auto mb-12">
                    Tu transacción ha sido completada exitosamente. El siguiente paso es agendar tu sesión de inicio con nuestro equipo.
                </p>

                <Card className="max-w-4xl mx-auto overflow-hidden bg-white/5">
                    <div className="p-4 border-b border-white/10 flex justify-between items-center bg-black/20">
                        <span className="font-bold">Agenda tu Onboarding</span>
                        <span className="text-xs text-secondary">Paso final</span>
                    </div>
                    <div className="calendly-wrapper" style={{ minHeight: '650px' }}>
                        {/* Calendly Inline Widget */}
                        {/* Note: In a real implementation, add the script to index.html or use react-calendly */}
                        <div
                            className="calendly-inline-widget"
                            data-url="https://calendly.com/tuusuario/consulta?hide_landing_page_details=1&hide_gdpr_banner=1"
                            style={{ minWidth: '320px', height: '650px' }}
                        />
                    </div>
                </Card>

                <div className="mt-8">
                    <p className="text-sm text-secondary mb-4">¿No ves el calendario?</p>
                    <Button variant="outline" as="a" href="https://calendly.com/tuusuario/consulta" target="_blank" rel="noopener noreferrer">
                        Abrir en nueva ventana
                    </Button>
                </div>
            </Section>
        </div>
    );
};
