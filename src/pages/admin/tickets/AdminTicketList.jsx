import React, { useEffect, useState } from 'react';
import { supabase } from '../../../supa-client';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Loader2, MessageSquare, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AdminTicketList = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTickets();
    }, []);

    const fetchTickets = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('tickets')
                .select('*, profiles(email, full_name)')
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
            <h1 className="text-3xl font-bold">Gestión de Soporte (MSP)</h1>
            <p className="text-secondary">Tickets de clientes pendientes de atención.</p>

            <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-secondary/5 border-b border-border">
                                <th className="p-4 font-semibold text-secondary">ID / Asunto</th>
                                <th className="p-4 font-semibold text-secondary">Cliente</th>
                                <th className="p-4 font-semibold text-secondary">Estado</th>
                                <th className="p-4 font-semibold text-secondary">Prioridad</th>
                                <th className="p-4 font-semibold text-secondary">Fecha</th>
                                <th className="p-4 text-right font-semibold text-secondary">Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="6" className="text-center p-8"><Loader2 className="animate-spin mx-auto text-primary" /></td></tr>
                            ) : tickets.length > 0 ? (
                                tickets.map(ticket => (
                                    <tr key={ticket.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                        <td className="p-4">
                                            <div className="font-bold mb-1">{ticket.subject}</div>
                                            <div className="text-xs text-secondary">#{ticket.id.slice(0, 8)}</div>
                                        </td>
                                        <td className="p-4">
                                            <div className="text-sm">{ticket.profiles?.full_name || 'N/A'}</div>
                                            <div className="text-xs text-secondary">{ticket.profiles?.email}</div>
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded text-xs uppercase font-bold ${getStatusColor(ticket.status)}`}>
                                                {ticket.status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-sm capitalize">{ticket.priority}</td>
                                        <td className="p-4 text-sm text-secondary">
                                            {new Date(ticket.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="p-4 text-right">
                                            <Button size="sm" variant="ghost" as={Link} to={`/admin/tickets/${ticket.id}`}>
                                                <Eye size={16} className="mr-2" />
                                                Ver
                                            </Button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="6" className="text-center p-8 text-secondary">No hay tickets.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};
