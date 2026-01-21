
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Auth } from './pages/Auth';

// Import stub pages
import {
  Contact,
  HowItWorks,
  Privacy,
  Terms,
  Refund,
  Disclaimer,
  Checkout,
  Success,
  Cancel,
  LegalAgreement
} from './pages/StubPages';

import { CustomerDashboard, AdminDashboard } from './pages/DashboardPages';

import {
  ClientsList,
  ClientDetail,
  AdminTicketList,
  AdminTicketDetail,
  TicketList,
  NewTicket,
  TicketDetail,
  BookingCalendar,
  AdminCalendar
} from './pages/AdminTicketPages';

import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { DashboardLayout } from './layout/DashboardLayout';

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
