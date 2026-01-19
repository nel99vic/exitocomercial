import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Users, DollarSign, MessageSquare, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

import { supabase } from '../../supa-client';
import { useEffect, useState } from 'react';

export const AdminDashboard = () => {
    const [tasks, setTasks] = useState([]);

    // In a real app, fetch these stats from Supabase
    const stats = {
        totalRevenue: 15400,
        activeClients: 12,
        pendingTickets: 5,
        newLeads: 3
    };

    useEffect(() => {
        const fetchTasks = async () => {
            const { data } = await supabase
                .from('admin_tasks')
                .select('*')
                .eq('status', 'pending')
                .order('created_at', { ascending: false })
                .limit(5);
            if (data) setTasks(data);
        };
        fetchTasks();
    }, []);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Panel de Administración</h1>
            <p className="text-secondary">Visión general del negocio.</p>

            {/* Stats Overview */}
            <div className="grid md:grid-cols-4 gap-6">
                <Card className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-primary/20 p-3 rounded-full text-primary">
                            <DollarSign size={24} />
                        </div>
                        <div>
                            <div className="text-sm text-secondary">Ingresos Totales</div>
                            <div className="text-xl font-bold">${stats.totalRevenue}</div>
                        </div>
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-blue-500/10 p-3 rounded-full text-blue-500">
                            <Users size={24} />
                        </div>
                        <div>
                            <div className="text-sm text-secondary">Clientes Activos</div>
                            <div className="text-xl font-bold">{stats.activeClients}</div>
                        </div>
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-red-500/10 p-3 rounded-full text-red-500">
                            <MessageSquare size={24} />
                        </div>
                        <div>
                            <div className="text-sm text-secondary">Tickets Pendientes</div>
                            <div className="text-xl font-bold">{stats.pendingTickets}</div>
                        </div>
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-green-500/10 p-3 rounded-full text-green-500">
                            <TrendingUp size={24} />
                        </div>
                        <div>
                            <div className="text-sm text-secondary">Nuevos Leads</div>
                            <div className="text-xl font-bold">{stats.newLeads}</div>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Quick Actions */}
            <h2 className="text-xl font-bold mt-8 mb-4">Acciones Rápidas</h2>
            <div className="grid md:grid-cols-3 gap-6">
                <Button as={Link} to="/admin/clients" variant="outline">Ver Clientes</Button>
                <Button as={Link} to="/admin/tickets" variant="outline">Gestionar Tickets</Button>
                <Button as={Link} to="/admin/settings" variant="outline">Configuración</Button>
            </div>
            {/* Tasks Section */}
            <h2 className="text-xl font-bold mt-8 mb-4">Tareas de la Secretaria Virtual</h2>
            <Card className="p-0 overflow-hidden">
                {tasks.length > 0 ? (
                    <div className="divide-y divide-white/10">
                        {tasks.map(task => (
                            <div key={task.id} className="p-4 flex justify-between items-center hover:bg-white/5">
                                <div>
                                    <div className="font-bold flex items-center gap-2">
                                        {task.title}
                                        {task.priority === 'high' && (
                                            <span className="bg-red-500/20 text-red-500 text-xs px-2 py-0.5 rounded">URGENTE</span>
                                        )}
                                    </div>
                                    <div className="text-sm text-secondary">{task.description}</div>
                                </div>
                                <Button size="sm" variant="outline" as={Link} to="/admin/clients">
                                    Revisar
                                </Button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="p-8 text-center text-secondary">No hay tareas pendientes.</div>
                )}
            </Card>
        </div>
    );
};
