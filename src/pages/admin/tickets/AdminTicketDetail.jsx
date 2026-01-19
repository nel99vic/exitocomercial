import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../../../supa-client';
import { useAuth } from '../../../hooks/useAuth';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { ArrowLeft, Send, ShieldCheck, User } from 'lucide-react';

export const AdminTicketDetail = () => {
    const { ticketId } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [ticket, setTicket] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        fetchTicketAndMessages();

        // Subscribe to NEW messages for this ticket
        const channel = supabase
            .channel(`admin-ticket-${ticketId}`)
            .on('postgres_changes', {
                event: 'INSERT',
                schema: 'public',
                table: 'ticket_messages',
                filter: `ticket_id=eq.${ticketId}`
            }, (payload) => {
                setMessages(prev => [...prev, payload.new]);
            })
            .subscribe();

        return () => supabase.removeChannel(channel);
    }, [ticketId]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const fetchTicketAndMessages = async () => {
        setLoading(true);
        // Fetch Ticket & User Profile
        const { data: ticketData } = await supabase
            .from('tickets')
            .select('*, profiles(email, full_name)')
            .eq('id', ticketId)
            .single();

        setTicket(ticketData);

        // Fetch Messages
        const { data: msgsData } = await supabase
            .from('ticket_messages')
            .select('*')
            .eq('ticket_id', ticketId)
            .order('created_at', { ascending: true });

        setMessages(msgsData || []);
        setLoading(false);
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        await supabase
            .from('ticket_messages')
            .insert({
                ticket_id: ticketId,
                user_id: user.id, // Admin's ID
                message: newMessage,
                is_admin_reply: true
            });

        setNewMessage('');

        // Auto-update status to in_progress if it was open
        if (ticket.status === 'open') {
            await supabase.from('tickets').update({ status: 'in_progress' }).eq('id', ticketId);
            setTicket(prev => ({ ...prev, status: 'in_progress' }));
        }
    };

    const changeStatus = async (newStatus) => {
        const { error } = await supabase.from('tickets').update({ status: newStatus }).eq('id', ticketId);
        if (!error) setTicket(prev => ({ ...prev, status: newStatus }));
    };

    if (loading) return <div>Cargando...</div>;
    if (!ticket) return <div>Ticket no encontrado</div>;

    return (
        <div className="h-[calc(100vh-100px)] flex flex-col">
            {/* Header */}
            <div className="flex-none mb-4 bg-card p-4 rounded-lg border border-border">
                <div className="flex justify-between items-start">
                    <div>
                        <Button variant="ghost" onClick={() => navigate('/admin/tickets')} className="pl-0 mb-2 h-auto py-0">
                            <ArrowLeft size={16} className="mr-1" /> Volver
                        </Button>
                        <h1 className="text-xl font-bold">{ticket.subject}</h1>
                        <div className="text-sm text-secondary">
                            Cliente: {ticket.profiles?.full_name} ({ticket.profiles?.email})
                        </div>
                    </div>
                    <div className="flex gap-2">
                        {['open', 'in_progress', 'resolved', 'closed'].map(st => (
                            <button
                                key={st}
                                onClick={() => changeStatus(st)}
                                className={`px-2 py-1 rounded text-xs uppercase font-bold border transition-colors ${ticket.status === st
                                        ? 'bg-primary text-black border-primary'
                                        : 'border-white/10 text-secondary hover:bg-white/5'
                                    }`}
                            >
                                {st.replace('_', ' ')}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Chat Area */}
            <Card className="flex-1 flex flex-col overflow-hidden">
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/20">
                    {messages.map((msg) => {
                        const isAdminReply = msg.is_admin_reply;
                        // Logic check: if I sent it (as admin), it appears right. If customer sent it, left.
                        const isMe = msg.user_id === user.id;

                        return (
                            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] rounded-lg p-3 ${isAdminReply
                                        ? 'bg-primary text-black rounded-tr-none'
                                        : 'bg-zinc-800 rounded-tl-none'
                                    }`}>
                                    <div className="flex items-center gap-2 mb-1">
                                        {isAdminReply ? <ShieldCheck size={12} /> : <User size={12} />}
                                        <span className="text-xs font-bold opacity-70">
                                            {isAdminReply ? 'Agente (Tú)' : 'Cliente'}
                                        </span>
                                        <span className="text-[10px] opacity-40">
                                            {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                    <p className="text-sm whitespace-pre-wrap">{msg.message}</p>
                                </div>
                            </div>
                        );
                    })}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 border-t border-white/10 bg-card">
                    <form onSubmit={handleSendMessage} className="flex gap-2">
                        <input
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            className="flex-1 bg-background border border-border rounded-lg px-4 focus:outline-none focus:border-primary"
                            placeholder="Escribe una respuesta oficial..."
                        />
                        <Button type="submit" variant="primary">
                            <Send size={18} />
                        </Button>
                    </form>
                </div>
            </Card>
        </div>
    );
};
