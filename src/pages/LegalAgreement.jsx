import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../supa-client';
import { Button } from '../components/ui/Button';
import { Section } from '../components/ui/Section';
import { Loader2 } from 'lucide-react';

export const LegalAgreement = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [signed, setSigned] = useState(false);
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        checkSignature();
    }, [user]);

    const checkSignature = async () => {
        if (!user) return;
        try {
            const { data } = await supabase
                .from('legal_consents')
                .select('id')
                .eq('user_id', user.id)
                .single();

            if (data) {
                setSigned(true);
                // If already signed, redirect to checkout or dashboard
                navigate('/checkout');
            }
        } catch (error) {
            // No signature found, stay here
        } finally {
            setChecking(false);
        }
    };

    const handleAccept = async () => {
        setLoading(true);
        try {
            const { error } = await supabase.from('legal_consents').insert({
                user_id: user.id,
                contract_version: 'v1.0',
                user_agent: navigator.userAgent,
                ip_address: 'captured_on_server_if_possible' // Client side IP capture is unreliable, usually done on server or via edge function if critical. simplified here.
            });

            if (error) throw error;
            navigate('/checkout');
        } catch (err) {
            console.error('Error signing:', err);
            alert('Error al firmar. Intenta nuevamente.');
        } finally {
            setLoading(false);
        }
    };

    if (checking) return <div className="flex-center h-screen"><Loader2 className="animate-spin" /></div>;

    return (
        <Section className="max-w-4xl mx-auto py-12">
            <h1 className="text-3xl font-bold mb-6">Contrato de Servicios y Confidencialidad</h1>

            <div className="bg-card border border-border p-6 rounded-lg mb-8 h-96 overflow-y-auto">
                <h2 className="text-xl font-bold mb-4">TERMINOS Y CONDICIONES (NDA + SERVICIOS)</h2>
                <div className="prose dark:prose-invert">
                    <p><strong>1. OBJETO DEL CONTRATO:</strong> La prestación de servicios de consultoría para la construcción de crédito comercial...</p>
                    <p><strong>2. CONFIDENCIALIDAD (NDA):</strong> Ambas partes acuerdan mantener estricta confidencialidad sobre...</p>
                    <p><strong>3. NO GARANTÍA DE RESULTADOS:</strong> El cliente entiende que la aprobación de créditos depende de terceros...</p>
                    <p><strong>4. PAGOS:</strong> El pago es único y no reembolsable una vez iniciado el servicio...</p>
                    {/* Add full legal text here */}
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
                    <br />
                    <p>AL HACER CLIC EN "ACEPTAR Y FIRMAR", USTED ACEPTA VINCULARSE LEGALMENTE A ESTOS TÉRMINOS.</p>
                </div>
            </div>

            <div className="flex items-center gap-4 border-t pt-6">
                <Button onClick={handleAccept} isLoading={loading} size="lg" className="w-full md:w-auto">
                    ACEPTAR Y CONTINUAR AL PAGO
                </Button>
                <div className="text-sm text-muted-foreground">
                    Al firmar, aceptas que tu IP y datos de dispositivo sean registrados como evidencia.
                </div>
            </div>
        </Section>
    );
};
