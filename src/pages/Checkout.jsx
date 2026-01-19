import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { content } from '../data/content';
import { Loader2, ShieldCheck, Lock } from 'lucide-react';

export const Checkout = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { user, loading: authLoading } = useAuth();
    const planId = searchParams.get('plan');
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const plan = content.packages.find(p => p.id === planId);
        setSelectedPlan(plan || content.packages[0]);
    }, [planId]);

    const handleCheckout = async () => {
        if (!user) {
            navigate('/auth', { state: { from: { pathname: '/checkout', search: searchParams.toString() } } });
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch('/api/create-checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    userId: user.id,
                    productId: selectedPlan.id,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                if (response.status === 403 && data.redirect) {
                    // Redirect to legal agreement if not signed
                    navigate(data.redirect);
                    return;
                }
                throw new Error(data.error || 'Error iniciando pago');
            }

            if (data.url) {
                window.location.href = data.url;
            } else {
                throw new Error('No se recibió URL de redirección');
            }
        } catch (err) {
            console.error(err);
            setError(err.message || 'Hubo un problema contactando al procesador de pagos.');
            setIsLoading(false);
        }
    };

    if (authLoading || !selectedPlan) return <div className="page-checkout flex-center" style={{ height: '50vh' }}><Loader2 className="animate-spin text-gold" /></div>;

    return (
        <div className="page-checkout">
            <Section className="section-padding">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-3xl font-bold mb-8 text-center">Finalizar Compra</h1>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Order Summary */}
                        <Card className="p-6">
                            <h2 className="text-xl font-bold mb-4">Resumen del Pedido</h2>
                            <div className="flex justify-between items-center mb-4 p-4 bg-secondary/50 rounded-lg border border-white/5">
                                <div>
                                    <div className="font-bold text-lg">{selectedPlan.name}</div>
                                    <div className="text-sm text-secondary">{selectedPlan.subtitle}</div>
                                </div>
                                <div className="text-2xl font-bold text-gold">${selectedPlan.price}</div>
                            </div>
                            <ul className="text-sm text-secondary space-y-2 mb-6">
                                {selectedPlan.features.slice(0, 5).map((f, i) => (
                                    <li key={i} className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5" /> {f}</li>
                                ))}
                            </ul>
                            <div className="border-t border-white/10 pt-4 flex justify-between font-bold text-xl">
                                <span>Total Hoy:</span>
                                <span>${selectedPlan.price}</span>
                            </div>
                        </Card>

                        {/* Payment Action */}
                        <Card className="p-6 flex flex-col justify-center">
                            <h2 className="text-xl font-bold mb-4">Pago Seguro</h2>

                            <div className="bg-[#1a1d24] p-6 rounded-lg border border-gray-700/50 text-center">
                                <ShieldCheck size={48} className="text-gold mx-auto mb-4" />
                                <p className="mb-6 text-secondary text-sm">
                                    Serás redirigido a Square para completar tu pago de forma 100% segura.
                                </p>

                                {error && (
                                    <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded mb-4 text-sm">
                                        {error}
                                    </div>
                                )}

                                <Button
                                    variant="primary"
                                    className="w-full"
                                    size="lg"
                                    onClick={handleCheckout}
                                    isLoading={isLoading}
                                >
                                    Pagar Ahora ${selectedPlan.price}
                                </Button>

                                <div className="mt-4 text-xs text-secondary flex items-center justify-center gap-2 opacity-70">
                                    <Lock size={12} />
                                    <span>Encriptación SSL de 256-bit</span>
                                </div>
                            </div>

                            <div className="mt-6 text-center text-xs text-secondary">
                                <p>Al continuar, aceptas nuestros <a href="/terms" className="underline hover:text-white">Términos de Servicio</a> y confirmas que has firmado el acuerdo de servicios.</p>
                            </div>
                        </Card>
                    </div>
                </div>
            </Section>
        </div>
    );
};
