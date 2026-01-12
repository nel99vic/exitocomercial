import React, { useState, useEffect } from 'react';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Mail, Phone, MessageSquare, Loader2, CheckCircle2 } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export const Contact = () => {
    useSEO("Contacto", "Agenda una llamada para evaluar tu perfil de crédito comercial hoy mismo.");

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        const script = document.createElement('script');
        script.src = "https://assets.calendly.com/assets/external/widget.js";
        script.async = true;
        document.body.appendChild(script);

        return () => {
            if (document.body.contains(script)) {
                document.body.removeChild(script);
            }
        };
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate Formspree/Netlify submission for MVP
        try {
            await new Promise(r => setTimeout(r, 1500));
            setSuccess(true);
        } catch (error) {
            console.error("Error submitting form", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="page-contact">
            <Section className="section-header text-center pt-24 pb-12">
                <h1 className="text-5xl font-bold mb-6">Hablemos de tu Negocio</h1>
                <p className="text-xl text-secondary max-w-2xl mx-auto">
                    Elige una hora en nuestro calendario o envíanos un mensaje.
                </p>
            </Section>

            <Section className="contact-grid-section">
                <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem', maxWidth: '1000px', margin: '0 auto' }}>

                    <Card className="calendar-card" style={{ minHeight: '600px', display: 'flex', flexDirection: 'column' }}>
                        <h3 className="text-center font-bold text-lg mb-4 mt-4">Agenda tu Consulta</h3>
                        <div className="calendly-inline-widget flex-1" data-url="https://calendly.com/tuusuario/consulta?hide_landing_page_details=1&hide_gdpr_banner=1" style={{ minWidth: '320px', height: '630px' }}></div>
                    </Card>

                    <div className="contact-info flex flex-col gap-8">
                        <Card className="p-8">
                            {!success ? (
                                <form
                                    name="contact"
                                    method="POST"
                                    data-netlify="true"
                                    onSubmit={handleSubmit}
                                    className="space-y-4"
                                >
                                    <input type="hidden" name="form-name" value="contact" />

                                    <h4 className="text-xl font-bold mb-4">Envíanos un mensaje</h4>
                                    <div>
                                        <label className="block text-sm text-secondary mb-1">Nombre</label>
                                        <input required name="name" type="text" className="w-full p-3 rounded bg-black/20 border border-white/10 focus:border-gold outline-none transition-colors" placeholder="Tu nombre" />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-secondary mb-1">Email</label>
                                        <input required name="email" type="email" className="w-full p-3 rounded bg-black/20 border border-white/10 focus:border-gold outline-none transition-colors" placeholder="tucorreo@empresa.com" />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-secondary mb-1">Mensaje</label>
                                        <textarea required name="message" rows="4" className="w-full p-3 rounded bg-black/20 border border-white/10 focus:border-gold outline-none transition-colors" placeholder="¿Cómo podemos ayudarte?"></textarea>
                                    </div>
                                    <Button variant="primary" className="w-full" isLoading={isSubmitting}>
                                        Enviar Mensaje
                                    </Button>
                                </form>
                            ) : (
                                <div className="text-center py-12">
                                    <div className="inline-flex items-center justify-center p-3 bg-green-500/10 rounded-full mb-4">
                                        <CheckCircle2 size={32} className="text-green-500" />
                                    </div>
                                    <h4 className="text-xl font-bold mb-2">¡Mensaje Enviado!</h4>
                                    <p className="text-secondary">Te responderemos a la brevedad posible.</p>
                                    <button onClick={() => setSuccess(false)} className="text-sm text-gold mt-4 hover:underline">Enviar otro mensaje</button>
                                </div>
                            )}
                        </Card>

                        <div>
                            <h3 className="text-xl font-bold mb-4 px-2">Contacto Directo</h3>
                            <div className="flex flex-col gap-3">
                                <a href="mailto:info@exitocomercial.shop" className="flex items-center gap-3 p-3 hover:bg-white/5 rounded-lg transition-colors group">
                                    <div className="p-2 bg-secondary rounded-full text-gold group-hover:text-white"><Mail size={18} /></div>
                                    <span className="text-secondary group-hover:text-white">info@exitocomercial.shop</span>
                                </a>
                                <a href="#" className="flex items-center gap-3 p-3 hover:bg-white/5 rounded-lg transition-colors group">
                                    <div className="p-2 bg-secondary rounded-full text-gold group-hover:text-white"><Phone size={18} /></div>
                                    <span className="text-secondary group-hover:text-white">+1 (555) 123-4567</span>
                                </a>
                                <a href="#" className="flex items-center gap-3 p-3 hover:bg-white/5 rounded-lg transition-colors group">
                                    <div className="p-2 bg-secondary rounded-full text-gold group-hover:text-white"><MessageSquare size={18} /></div>
                                    <span className="text-secondary group-hover:text-white">WhatsApp Chat</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
};
