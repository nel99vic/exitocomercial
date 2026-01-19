import React, { useState, useEffect } from 'react';
import { supabase } from '../../../supa-client';
import { useAuth } from '../../../hooks/useAuth';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Calendar as CalendarIcon, Clock, Check } from 'lucide-react';

export const BookingCalendar = () => {
    const { user } = useAuth();
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [myAppointments, setMyAppointments] = useState([]);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        const { data } = await supabase
            .from('appointments')
            .select('*')
            .eq('user_id', user.id)
            .order('start_time', { ascending: true });
        setMyAppointments(data || []);
    };

    const handleBook = async () => {
        if (!selectedDate || !selectedTime) return;
        setLoading(true);

        // Construct ISO string
        const startDateTime = new Date(`${selectedDate}T${selectedTime}`);
        const endDateTime = new Date(startDateTime.getTime() + 60 * 60 * 1000); // 1 hour duration

        try {
            const { error } = await supabase
                .from('appointments')
                .insert({
                    user_id: user.id,
                    start_time: startDateTime.toISOString(),
                    end_time: endDateTime.toISOString(),
                    status: 'scheduled'
                });

            if (error) throw error;

            setSuccess(true);
            fetchAppointments();
            setSelectedDate('');
            setSelectedTime('');

            setTimeout(() => setSuccess(false), 3000);
        } catch (error) {
            console.error('Error booking:', error);
            alert('Error al agendar. Intenta de nuevo.');
        } finally {
            setLoading(false);
        }
    };

    // Generate next 5 available days
    const generateDates = () => {
        const dates = [];
        const today = new Date();
        for (let i = 1; i <= 7; i++) {
            const d = new Date(today);
            d.setDate(today.getDate() + i);
            if (d.getDay() !== 0 && d.getDay() !== 6) { // Skip weekends
                dates.push(d.toISOString().split('T')[0]);
            }
        }
        return dates.slice(0, 5); // Return next 5 weekdays
    };

    const availableSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Agenda tu Asesoría</h1>
            <p className="text-secondary">Selecciona un horario para reunirte con nuestros expertos.</p>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Booking Form */}
                <Card className="p-6">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <CalendarIcon className="text-gold" /> Nueva Cita
                    </h2>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Fecha (Días Hábiles)</label>
                            <div className="grid grid-cols-3 gap-2">
                                {generateDates().map(date => (
                                    <button
                                        key={date}
                                        onClick={() => setSelectedDate(date)}
                                        className={`p-2 rounded border text-sm transition-colors ${selectedDate === date
                                                ? 'bg-primary border-primary text-black font-bold'
                                                : 'border-white/10 hover:bg-white/5'
                                            }`}
                                    >
                                        {new Date(date).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric' })}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {selectedDate && (
                            <div>
                                <label className="block text-sm font-medium mb-2">Hora</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {availableSlots.map(time => (
                                        <button
                                            key={time}
                                            onClick={() => setSelectedTime(time)}
                                            className={`p-2 rounded border text-sm transition-colors ${selectedTime === time
                                                    ? 'bg-primary border-primary text-black font-bold'
                                                    : 'border-white/10 hover:bg-white/5'
                                                }`}
                                        >
                                            {time}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <Button
                            variant="primary"
                            className="w-full mt-4"
                            disabled={!selectedDate || !selectedTime || loading}
                            onClick={handleBook}
                            isLoading={loading}
                        >
                            {success ? <span className="flex items-center gap-2"><Check /> Agendado!</span> : 'Confirmar Cita'}
                        </Button>
                    </div>
                </Card>

                {/* My Appointments */}
                <Card className="p-6">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <Clock className="text-secondary" /> Mis Citas
                    </h2>

                    {myAppointments.length > 0 ? (
                        <div className="space-y-3">
                            {myAppointments.map(apt => (
                                <div key={apt.id} className="p-3 bg-secondary/5 rounded border border-white/5 flex justify-between items-center">
                                    <div>
                                        <div className="font-bold">
                                            {new Date(apt.start_time).toLocaleDateString()}
                                        </div>
                                        <div className="text-sm text-secondary">
                                            {new Date(apt.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </div>
                                    <div className={`text-xs uppercase font-bold px-2 py-1 rounded ${apt.status === 'scheduled' ? 'bg-blue-500/10 text-blue-500' : 'bg-secondary/10 text-secondary'
                                        }`}>
                                        {apt.status}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-secondary text-sm text-center py-8">
                            No tienes citas programadas.
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
};
