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

function App() {
  return (
    <Routes>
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
    </Routes>
  );
}

export default App;
