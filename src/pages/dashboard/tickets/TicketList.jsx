import React, { useEffect, useState } from 'react';
import { supabase } from '../../../supa-client';
import { useAuth } from '../../../hooks/useAuth';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Plus, MessageSquare, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const TicketList = () => {
    const { user } = useAuth();
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) fetchTickets();
    }, [user]);

    const fetchTickets = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('tickets')
                .select('*')
                .eq('user_id', user.id)
                .order('created_at', { ascending: false });

            if (error) throw error;
            setTickets(data || []);
        } catch (error) {
            console.error('Error fetching tickets:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'open': return 'bg-green-500/10 text-green-500';
            case 'in_progress': return 'bg-blue-500/10 text-blue-500';
            case 'resolved': return 'bg-yellow-500/10 text-yellow-500';
            case 'closed': return 'bg-secondary/10 text-secondary';
            default: return 'bg-secondary/10 text-secondary';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Mis Tickets</h1>
                    <p className="text-secondary">Historial de casos de soporte.</p>
                </div>
                <Button as={Link} to="/dashboard/tickets/new">
                    <Plus size={18} className="mr-2" /> Nuevo Ticket
                </Button>
            </div>

            {loading ? (
                <div className="flex-center py-12"><Loader2 className="animate-spin text-primary" /></div>
            ) : tickets.length > 0 ? (
                <div className="grid gap-4">
                    {tickets.map(ticket => (
                        <Card key={ticket.id} className="p-4 hover:border-gold/50 transition-colors">
                            <Link to={`/dashboard/tickets/${ticket.id}`} className="flex justify-between items-center">
                                <div className="flex items-start gap-4">
                                    <div className="bg-secondary/10 p-3 rounded-lg">
                                        <MessageSquare size={24} className="text-gold" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg mb-1">{ticket.subject}</h3>
                                        <div className="flex items-center gap-3 text-sm text-secondary">
                                            <span>#{ticket.id.slice(0, 8)}</span>
                                            <span>•</span>
                                            <span>{new Date(ticket.created_at).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getStatusColor(ticket.status)}`}>
                                        {ticket.status.replace('_', ' ')}
                                    </span>
                                    <span className="text-xs text-secondary">Prioridad: {ticket.priority}</span>
                                </div>
                            </Link>
                        </Card>
                    ))}
                </div>
            ) : (
                <Card className="p-12 text-center">
                    <div className="mb-4 bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                        <MessageSquare size={32} className="text-secondary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">No tienes tickets</h3>
                    <p className="text-secondary mb-6">Si necesitas ayuda con tu crédito o servicios, abre un ticket aquí.</p>
                    <Button as={Link} to="/dashboard/tickets/new">
                        Crear Primer Ticket
                    </Button>
                </Card>
            )}
        </div>
    );
};
