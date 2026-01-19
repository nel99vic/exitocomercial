import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../../../supa-client';
import { useAuth } from '../../../hooks/useAuth';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { ArrowLeft, Send, User, ShieldCheck } from 'lucide-react';

export const TicketDetail = () => {
    const { ticketId } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [ticket, setTicket] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (ticketId) {
            fetchTicketAndMessages();

            // Realtime subscription for new messages
            const channel = supabase
                .channel(`ticket-${ticketId}`)
                .on('postgres_changes', {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'ticket_messages',
                    filter: `ticket_id=eq.${ticketId}`
                }, (payload) => {
                    setMessages(prev => [...prev, payload.new]);
                })
                .subscribe();

            return () => {
                supabase.removeChannel(channel);
            };
        }
    }, [ticketId]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const fetchTicketAndMessages = async () => {
        try {
            setLoading(true);

            // Fetch Ticket Info
            const { data: ticketData, error: ticketError } = await supabase
                .from('tickets')
                .select('*')
                .eq('id', ticketId)
                .single();

            if (ticketError) throw ticketError;
            setTicket(ticketData);

            // Fetch Messages
            const { data: msgsData, error: msgsError } = await supabase
                .from('ticket_messages')
                .select('*')
                .eq('ticket_id', ticketId)
                .order('created_at', { ascending: true });

            if (msgsError) throw msgsError;
            setMessages(msgsData || []);

        } catch (error) {
            console.error('Error fetching ticket data:', error);
            navigate('/dashboard/tickets');
        } finally {
            setLoading(false);
        }
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        try {
            await supabase
                .from('ticket_messages')
                .insert({
                    ticket_id: ticketId,
                    user_id: user.id,
                    message: newMessage,
                    is_admin_reply: false
                });

            setNewMessage('');
        } catch (error) {
            console.error('Error sending message:', error);
        }
    };

    if (loading) return <div className="p-8 text-center">Cargando...</div>;
    if (!ticket) return null;

    return (
        <div className="h-[calc(100vh-100px)] flex flex-col">
            <div className="flex-none mb-4">
                <Button variant="ghost" onClick={() => navigate('/dashboard/tickets')} className="pl-0 hover:pl-2 transition-all">
                    <ArrowLeft size={18} className="mr-2" /> Volver
                </Button>
                <div className="flex justify-between items-start mt-4">
                    <div>
                        <h1 className="text-2xl font-bold">{ticket.subject}</h1>
                        <p className="text-secondary text-sm">Ticket ID: {ticket.id}</p>
                    </div>
                    <span className="bg-secondary/20 px-3 py-1 rounded text-sm uppercase font-bold">
                        {ticket.status}
                    </span>
                </div>
            </div>

            <Card className="flex-1 flex flex-col overflow-hidden">
                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/20">
                    {messages.map((msg) => {
                        const isMe = msg.user_id === user.id;
                        const isAdmin = msg.is_admin_reply; // Or logic provided by backend flag

                        return (
                            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] rounded-lg p-3 ${isMe
                                        ? 'bg-primary text-black rounded-tr-none'
                                        : isAdmin
                                            ? 'bg-secondary/20 border border-gold/30 rounded-tl-none'
                                            : 'bg-zinc-800 rounded-tl-none'
                                    }`}>
                                    <div className="flex items-center gap-2 mb-1">
                                        {isAdmin ? (
                                            <ShieldCheck size={12} className="text-gold" />
                                        ) : (
                                            <User size={12} className="opacity-50" />
                                        )}
                                        <span className="text-xs font-bold opacity-70">
                                            {isAdmin ? 'Soporte' : (isMe ? 'Tú' : 'Usuario')}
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

                {/* Input Area */}
                {ticket.status !== 'closed' ? (
                    <div className="p-4 border-t border-white/10 bg-card">
                        <form onSubmit={handleSendMessage} className="flex gap-2">
                            <input
                                type="text"
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                className="flex-1 bg-background border border-border rounded-lg px-4 focus:outline-none focus:border-primary"
                                placeholder="Escribe tu mensaje..."
                            />
                            <Button type="submit" variant="primary">
                                <Send size={18} />
                            </Button>
                        </form>
                    </div>
                ) : (
                    <div className="p-4 bg-secondary/10 text-center text-sm text-secondary">
                        Este ticket ha sido cerrado. Si necesitas ayuda, abre uno nuevo.
                    </div>
                )}
            </Card>
        </div>
    );
};
