import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../../supa-client';
import { useAuth } from '../../hooks/useAuth';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Loader2, ArrowLeft, Mail, Phone, Building, Save } from 'lucide-react';

export const ClientDetail = () => {
    const { clientId } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth(); // Current admin user
    const [client, setClient] = useState(null);
    const [notes, setNotes] = useState([]); // Placeholder for now until we build notes UI
    const [loading, setLoading] = useState(true);
    const [newNote, setNewNote] = useState('');
    const [statusUpdating, setStatusUpdating] = useState(false);

    useEffect(() => {
        fetchClientDetails();
        fetchNotes();
    }, [clientId]);

    const fetchClientDetails = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', clientId)
                .single();

            if (error) throw error;
            setClient(data);
        } catch (error) {
            console.error('Error fetching client:', error);
            // navigate('/admin/clients');
        } finally {
            setLoading(false);
        }
    };

    const fetchNotes = async () => {
        const { data } = await supabase
            .from('crm_notes')
            .select('*, profiles:author_id(email)')
            .eq('user_id', clientId)
            .order('created_at', { ascending: false });
        if (data) setNotes(data);
    };

    const handleStatusChange = async (newStatus) => {
        setStatusUpdating(true);
        const { error } = await supabase
            .from('profiles')
            .update({ crm_status: newStatus })
            .eq('id', clientId);

        if (!error) {
            setClient(prev => ({ ...prev, crm_status: newStatus }));
        }
        setStatusUpdating(false);
    };

    const handleAddNote = async () => {
        if (!newNote.trim()) return;

        const { data, error } = await supabase
            .from('crm_notes')
            .insert({
                user_id: clientId,
                author_id: user.id,
                content: newNote
            })
            .select('*, profiles:author_id(email)')
            .single();

        if (data) {
            setNotes([data, ...notes]);
            setNewNote('');
        }
    };

    if (loading) return <div className="flex-center h-screen"><Loader2 className="animate-spin text-primary" /></div>;
    if (!client) return <div className="text-center p-8">Cliente no encontrado</div>;

    return (
        <div className="space-y-6">
            <Button variant="ghost" onClick={() => navigate('/admin/clients')} className="pl-0 hover:pl-2 transition-all">
                <ArrowLeft size={18} className="mr-2" /> Volver a Clientes
            </Button>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Main Profile Info */}
                <div className="md:col-span-2 space-y-6">
                    <Card className="p-6">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h1 className="text-2xl font-bold mb-1">{client.full_name}</h1>
                                <div className="text-secondary flex items-center gap-2">
                                    <Mail size={14} /> {client.email}
                                </div>
                            </div>
                            <div className="flex gap-2">
                                {['lead', 'active', 'churned'].map(status => (
                                    <button
                                        key={status}
                                        onClick={() => handleStatusChange(status)}
                                        className={`px-3 py-1 rounded border text-xs uppercase font-bold transition-colors ${client.crm_status === status
                                                ? 'bg-primary border-primary text-black'
                                                : 'border-white/20 text-secondary hover:bg-white/5'
                                            }`}
                                        disabled={statusUpdating}
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-secondary/10 rounded-lg">
                                <div className="text-xs text-secondary mb-1">Teléfono</div>
                                <div className="flex items-center gap-2">
                                    <Phone size={14} className="opacity-50" />
                                    {client.phone || 'No registrado'}
                                </div>
                            </div>
                            <div className="p-4 bg-secondary/10 rounded-lg">
                                <div className="text-xs text-secondary mb-1">Empresa</div>
                                <div className="flex items-center gap-2">
                                    <Building size={14} className="opacity-50" />
                                    {client.company_name || 'No registrada'}
                                </div>
                            </div>
                        </div>
                    </Card>

                    {/* CRM Notes */}
                    <Card className="p-6">
                        <h2 className="text-xl font-bold mb-4">Notas Internas</h2>
                        <div className="flex gap-2 mb-6">
                            <input
                                type="text"
                                value={newNote}
                                onChange={(e) => setNewNote(e.target.value)}
                                placeholder="Escribe una nota interna..."
                                className="flex-1 bg-background border border-border rounded px-4 py-2 text-sm focus:outline-none focus:border-primary"
                                onKeyDown={(e) => e.key === 'Enter' && handleAddNote()}
                            />
                            <Button size="sm" onClick={handleAddNote}>
                                <Save size={16} />
                            </Button>
                        </div>

                        <div className="space-y-4">
                            {notes.length > 0 ? (
                                notes.map(note => (
                                    <div key={note.id} className="p-3 bg-secondary/5 rounded border border-white/5">
                                        <p className="text-sm mb-2">{note.content}</p>
                                        <div className="text-xs text-secondary flex justify-between">
                                            <span>{note.profiles?.email}</span>
                                            <span>{new Date(note.created_at).toLocaleString()}</span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center text-secondary text-sm italic">No hay notas todavía.</div>
                            )}
                        </div>
                    </Card>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-6">
                    <Card className="p-6">
                        <h3 className="font-bold mb-4">Pedidos</h3>
                        <div className="text-sm text-secondary">
                            Próximamente: Historial de pedidos desde la tabla `orders`.
                        </div>
                    </Card>
                    <Card className="p-6">
                        <h3 className="font-bold mb-4">Documentos</h3>
                        <div className="text-sm text-secondary">
                            Próximamente: Archivos de `onboarding_forms`.
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};
