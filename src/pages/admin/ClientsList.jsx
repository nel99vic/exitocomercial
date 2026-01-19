import React, { useEffect, useState } from 'react';
import { supabase } from '../../supa-client';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Search, Loader2, User, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ClientsList = () => {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchClients();
    }, []);

    const fetchClients = async () => {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setClients(data || []);
        } catch (error) {
            console.error('Error fetching clients:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredClients = clients.filter(client =>
        client.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.full_name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusColor = (status) => {
        switch (status) {
            case 'active': return 'text-green-500 bg-green-500/10';
            case 'lead': return 'text-blue-500 bg-blue-500/10';
            case 'onboarding': return 'text-yellow-500 bg-yellow-500/10';
            case 'churned': return 'text-red-500 bg-red-500/10';
            default: return 'text-secondary bg-secondary/10';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <h1 className="text-3xl font-bold">Base de Clientes</h1>
                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary" size={18} />
                    <input
                        type="text"
                        placeholder="Buscar por nombre o email..."
                        className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-secondary/5 border-b border-border">
                                <th className="p-4 font-semibold text-secondary">Cliente</th>
                                <th className="p-4 font-semibold text-secondary">Email</th>
                                <th className="p-4 font-semibold text-secondary">Estado</th>
                                <th className="p-4 font-semibold text-secondary">Fecha Ingreso</th>
                                <th className="p-4 font-semibold text-secondary text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="p-8 text-center">
                                        <Loader2 className="animate-spin text-primary mx-auto" />
                                    </td>
                                </tr>
                            ) : filteredClients.length > 0 ? (
                                filteredClients.map((client) => (
                                    <tr key={client.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                                                    <User size={16} />
                                                </div>
                                                <span className="font-medium">{client.full_name || 'Sin Nombre'}</span>
                                            </div>
                                        </td>
                                        <td className="p-4 text-secondary">{client.email}</td>
                                        <td className="p-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium uppercase ${getStatusColor(client.crm_status)}`}>
                                                {client.crm_status || 'lead'}
                                            </span>
                                        </td>
                                        <td className="p-4 text-secondary text-sm">
                                            {new Date(client.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="p-4 text-right">
                                            <Button size="sm" variant="ghost" as={Link} to={`/admin/clients/${client.id}`}>
                                                <Eye size={16} className="mr-2" />
                                                Detalles
                                            </Button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="p-8 text-center text-secondary">
                                        No se encontraron clientes.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};
