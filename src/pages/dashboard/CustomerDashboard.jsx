import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { CheckCircle, Clock, FileText, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CustomerDashboard = () => {
    const { user } = useAuth();

    // In a real app, fetch these stats from Supabase
    const stats = {
        status: 'En Proceso',
        nextStep: 'Subir Documentos',
        documentsPending: 2,
        ticketsOpen: 0
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Hola, {user?.user_metadata?.full_name || 'Cliente'} 👋</h1>
            <p className="text-secondary">Bienvenido a tu panel de control de crédito comercial.</p>

            {/* Status Overview */}
            <div className="grid md:grid-cols-3 gap-6">
                <Card className="p-6 border-l-4 border-l-gold">
                    <div className="flex items-center gap-4">
                        <div className="bg-gold/10 p-3 rounded-full text-gold">
                            <Clock size={24} />
                        </div>
                        <div>
                            <div className="text-sm text-secondary">Estado del Servicio</div>
                            <div className="text-xl font-bold">{stats.status}</div>
                        </div>
                    </div>
                </Card>

                <Card className="p-6 border-l-4 border-l-blue-500">
                    <div className="flex items-center gap-4">
                        <div className="bg-blue-500/10 p-3 rounded-full text-blue-500">
                            <FileText size={24} />
                        </div>
                        <div>
                            <div className="text-sm text-secondary">Documentos Pendientes</div>
                            <div className="text-xl font-bold">{stats.documentsPending}</div>
                        </div>
                    </div>
                </Card>

                <Card className="p-6 border-l-4 border-l-green-500">
                    <div className="flex items-center gap-4">
                        <div className="bg-green-500/10 p-3 rounded-full text-green-500">
                            <CheckCircle size={24} />
                        </div>
                        <div>
                            <div className="text-sm text-secondary">Próximo Paso</div>
                            <div className="text-xl font-bold">{stats.nextStep}</div>
                        </div>
                    </div>
                </Card>
            </div>

            {/* WhatsApp CTA */}
            <div className="flex justify-end">
                <a
                    href="https://wa.me/15551234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-4 py-2 rounded-full font-bold transition-colors shadow-lg"
                >
                    <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="css-i6dzq1"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                    Chat de Soporte
                </a>
            </div>

            {/* Action Required */}
            <Card className="p-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h2 className="text-xl font-bold mb-2">Completar Onboarding</h2>
                        <p className="text-secondary">Necesitamos que subas tu EIN y Artículos de Incorporación para continuar.</p>
                    </div>
                    <Button as={Link} to="/dashboard/onboarding" className="whitespace-nowrap">
                        Ir al Formulario <ArrowRight size={18} className="ml-2" />
                    </Button>
                </div>
            </Card>
        </div>
    );
};
