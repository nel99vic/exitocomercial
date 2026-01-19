import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../../supa-client';
import { useAuth } from '../../../hooks/useAuth';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { ArrowLeft, Send } from 'lucide-react';

export const NewTicket = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [priority, setPriority] = useState('normal');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!subject.trim() || !message.trim()) return;

        setLoading(true);
        try {
            // 1. Create Ticket
            const { data: ticket, error: ticketError } = await supabase
                .from('tickets')
                .insert({
                    user_id: user.id,
                    subject,
                    priority,
                    status: 'open'
                })
                .select()
                .single();

            if (ticketError) throw ticketError;

            // 2. Create Initial Message
            const { error: msgError } = await supabase
                .from('ticket_messages')
                .insert({
                    ticket_id: ticket.id,
                    user_id: user.id,
                    message,
                    is_admin_reply: false
                });

            if (msgError) throw msgError;

            // 3. Send WhatsApp Notification (Async)
            // Ideally we do this via a Supabase Database Webhook/Edge Function, 
            // but for this MVP we call the API from client (fire and forget).
            if (user.user_metadata?.phone) {
                fetch('/api/send-whatsapp', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        to: user.user_metadata.phone,
                        body: `Hola ${user.user_metadata.full_name}, hemos recibido tu ticket "${subject}". Un agente lo revisará pronto.`
                    })
                }).catch(console.error);
            }

            navigate(`/dashboard/tickets/${ticket.id}`);
        } catch (error) {
            console.error('Error creating ticket:', error);
            alert('Error al crear el ticket. Intenta de nuevo.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <Button variant="ghost" onClick={() => navigate('/dashboard/tickets')} className="pl-0 hover:pl-2 transition-all">
                <ArrowLeft size={18} className="mr-2" /> Volver a Tickets
            </Button>

            <h1 className="text-3xl font-bold">Nuevo Caso de Soporte</h1>
            <p className="text-secondary">Describe tu problema para que nuestro equipo de MSP pueda ayudarte.</p>

            <Card className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium mb-2">Asunto</label>
                        <input
                            type="text"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
                            placeholder="Ej: Problema con reporte de experian"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Prioridad</label>
                        <select
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary"
                        >
                            <option value="low">Baja - Consulta general</option>
                            <option value="normal">Normal - Necesito ayuda</option>
                            <option value="high">Alta - Urgente</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Mensaje Detallado</label>
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="w-full bg-background border border-border rounded-lg px-4 py-3 h-40 focus:outline-none focus:border-primary resize-none"
                            placeholder="Describe los detalles..."
                            required
                        />
                    </div>

                    <div className="flex justify-end">
                        <Button type="submit" variant="primary" size="lg" isLoading={loading}>
                            <Send size={18} className="mr-2" /> Enviar Ticket
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};
