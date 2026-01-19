import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Contact } from './pages/Contact';
import { HowItWorks } from './pages/HowItWorks';
import { Privacy, Terms, Refund, Disclaimer } from './pages/Legal';
import { Checkout } from './pages/Checkout';
import { Success } from './pages/Success';
import { Cancel } from './pages/Cancel';
import { Auth } from './pages/Auth';
import { LegalAgreement } from './pages/LegalAgreement';

import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { DashboardLayout } from './layout/DashboardLayout';
import { CustomerDashboard } from './pages/dashboard/CustomerDashboard';
import { AdminDashboard } from './pages/dashboard/AdminDashboard';
import { ClientsList } from './pages/admin/ClientsList';
import { ClientDetail } from './pages/admin/ClientDetail';
import { AdminTicketList } from './pages/admin/tickets/AdminTicketList';
import { AdminTicketDetail } from './pages/admin/tickets/AdminTicketDetail';

import { TicketList } from './pages/dashboard/tickets/TicketList';
import { NewTicket } from './pages/dashboard/tickets/NewTicket';
import { TicketDetail } from './pages/dashboard/tickets/TicketDetail';
import { BookingCalendar } from './pages/dashboard/calendar/BookingCalendar';
import { AdminCalendar } from './pages/admin/calendar/AdminCalendar';

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="contact" element={<Contact />} />
        <Route path="how-it-works" element={<HowItWorks />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="refund" element={<Refund />} />
        <Route path="disclaimer" element={<Disclaimer />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="success" element={<Success />} />
        <Route path="cancel" element={<Cancel />} />
        <Route path="auth" element={<Auth />} />
        <Route path="legal" element={<LegalAgreement />} />
        <Route path="*" element={<div className="container section-padding"><h1>404 - Página no encontrada</h1></div>} />
      </Route>

      {/* Protected Customer Routes */}
      <Route element={<ProtectedRoute roles={['customer', 'admin']} />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<CustomerDashboard />} />
          <Route path="tickets" element={<TicketList />} />
          <Route path="tickets/new" element={<NewTicket />} />
          <Route path="tickets/:ticketId" element={<TicketDetail />} />
          <Route path="calendar" element={<BookingCalendar />} />
        </Route>
      </Route>

      {/* Protected Admin Routes */}
      <Route element={<ProtectedRoute roles={['admin']} />}>
        <Route path="/admin" element={<DashboardLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="clients" element={<ClientsList />} />
          <Route path="clients/:clientId" element={<ClientDetail />} />
          <Route path="tickets" element={<AdminTicketList />} />
          <Route path="tickets/:ticketId" element={<AdminTicketDetail />} />
          <Route path="calendar" element={<AdminCalendar />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
