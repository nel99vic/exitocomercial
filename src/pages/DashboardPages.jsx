
import React from 'react';

export const CustomerDashboard = () => (
    <div>
        <h1 className="text-3xl font-bold mb-6">Dashboard del Cliente</h1>
        <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-semibold mb-2">Tickets Activos</h3>
                <p className="text-3xl font-bold text-blue-600">0</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-semibold mb-2">Proyectos</h3>
                <p className="text-3xl font-bold text-green-600">0</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-semibold mb-2">Horas Facturadas</h3>
                <p className="text-3xl font-bold text-purple-600">0</p>
            </div>
        </div>
    </div>
);

export const AdminDashboard = () => (
    <div>
        <h1 className="text-3xl font-bold mb-6">Panel de Administración</h1>
        <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-semibold mb-2">Total Clientes</h3>
                <p className="text-3xl font-bold text-blue-600">0</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-semibold mb-2">Tickets Abiertos</h3>
                <p className="text-3xl font-bold text-yellow-600">0</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-semibold mb-2">Proyectos Activos</h3>
                <p className="text-3xl font-bold text-green-600">0</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-semibold mb-2">Ingresos Mes</h3>
                <p className="text-3xl font-bold text-purple-600">$0</p>
            </div>
        </div>
    </div>
);
