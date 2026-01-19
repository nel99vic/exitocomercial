import React, { useState, useEffect } from 'react';
import { supabase } from '../../../supa-client';
import { Card } from '../../../components/ui/Card';
import { Calendar, User } from 'lucide-react';

export const AdminCalendar = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        setLoading(true);
        const { data } = await supabase
            .from('appointments')
            .select('*, profiles(full_name, email, phone)')
            .order('start_time', { ascending: true });
        setAppointments(data || []);
        setLoading(false);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Agenda Global</h1>
            <p className="text-secondary">Próximas citas de todos los clientes.</p>

            <Card className="p-6">
                {loading ? (
                    <div>Cargando...</div>
                ) : appointments.length > 0 ? (
                    <div className="grid gap-4">
                        {appointments.map(apt => (
                            <div key={apt.id} className="p-4 bg-secondary/5 rounded border border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="bg-primary/10 p-3 rounded-lg text-primary">
                                        <Calendar size={24} />
                                    </div>
                                    <div>
                                        <div className="font-bold text-lg">
                                            {new Date(apt.start_time).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                        </div>
                                        <div className="text-gold font-mono">
                                            {new Date(apt.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(apt.end_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <div className="flex items-center justify-end gap-2 font-bold">
                                        <User size={16} /> {apt.profiles?.full_name || 'Desconocido'}
                                    </div>
                                    <div className="text-sm text-secondary">{apt.profiles?.email}</div>
                                    <div className="text-sm text-secondary">{apt.profiles?.phone}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 text-secondary">
                        No hay citas programadas.
                    </div>
                )}
            </Card>
        </div>
    );
};
