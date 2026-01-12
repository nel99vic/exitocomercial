import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, Users, Target, CheckCircle2, AlertCircle, ChevronDown, ChevronUp, Star } from 'lucide-react';
import { content } from '../data/content';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Packages } from '../components/sections/Packages';
import { FAQ } from '../components/sections/FAQ';
import { useSEO } from '../hooks/useSEO';
import './Home.css';

const iconMap = {
    Shield: Shield,
    Lock: Lock,
    Users: Users,
    Target: Target
};

const Hero = () => {
    const { hero } = content;
    return (
        <section className="hero">
            <div className="container hero__container">
                <div className="hero__content">
                    <div className="hero__badge">
                        <span className="badge-dot"></span>
                        Disponible para LLCs y Corps en EE.UU.
                    </div>
                    <h1 className="hero__title">
                        <span className="text-gradient">Construye Crédito Comercial</span> <br />
                        y Obtén Financiamiento Real
                    </h1>
                    <p className="hero__subtitle">{hero.subtitle}</p>
                    <div className="hero__actions">
                        <Button variant="primary" size="lg" as={Link} to="/services">{hero.ctaPrimary}</Button>
                        <Button variant="secondary" size="lg" as={Link} to="/contact">{hero.ctaSecondary}</Button>
                    </div>
                    <div className="hero__trust">
                        <div className="trust-item">
                            <CheckCircle2 size={16} className="text-gold" /> Sin afectar crédito personal
                        </div>
                        <div className="trust-item">
                            <CheckCircle2 size={16} className="text-gold" /> Proceso 100% Legal
                        </div>
                    </div>
                </div>
                <div className="hero__visual hidden-mobile">
                    <div className="hero-card-stack">
                        <div className="hero-card glass-card">
                            <div className="card-header">
                                <div className="circle"></div>
                                <div className="lines">
                                    <div className="line short"></div>
                                    <div className="line long"></div>
                                </div>
                            </div>
                            <div className="card-body">
                                <div className="approve-badge">Aprobado</div>
                                <div className="amount">$50,000</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const TrustBar = () => {
    return (
        <Section className="trust-bar" background="secondary">
            <div className="trust-grid">
                {content.trustBar.map((item, idx) => {
                    const Icon = iconMap[item.icon] || Shield;
                    return (
                        <div key={idx} className="trust-item-bar">
                            <Icon size={24} className="text-gold" />
                            <span>{item.text}</span>
                        </div>
                    );
                })}
            </div>
        </Section>
    );
};

const Problem = () => {
    return (
        <Section className="section-problem">
            <div className="text-center mb-12">
                <h2 className="section-title">¿Por qué el 80% de los negocios fallan en conseguir crédito?</h2>
                <p className="section-subtitle">No es por falta de ingresos, es por falta de estructura.</p>
            </div>
            <div className="problem-grid">
                <Card className="problem-card">
                    <div className="icon-box error"><AlertCircle size={32} /></div>
                    <h3>Mezclan Finanzas</h3>
                    <p>Usar tarjetas personales para gastos de negocio destruye tu perfil personal y limita el crecimiento.</p>
                </Card>
                <Card className="problem-card">
                    <div className="icon-box error"><AlertCircle size={32} /></div>
                    <h3>Estructura Incorrecta</h3>
                    <p>Una LLC mal registrada, con dirección incorrecta o códigos de industria de alto riesgo te descalifica automáticamente.</p>
                </Card>
                <Card className="problem-card">
                    <div className="icon-box error"><AlertCircle size={32} /></div>
                    <h3>Sin Historial Comercial</h3>
                    <p>Los bancos no prestan a "fantasmas". Si tu EIN no tiene reporte en D&B, Experian o Equifax, no existes.</p>
                </Card>
            </div>
        </Section>
    );
};

const Solution = () => {
    return (
        <Section className="section-solution" background="secondary">
            <div className="text-center mb-12">
                <h2 className="section-title">El Sistema {content.brand.name}</h2>
                <p className="section-subtitle">Un proceso paso a paso para desbloquear capital.</p>
            </div>
            <div className="steps-container">
                {[
                    { step: "01", title: "Fundamentos", desc: "Auditoría de entidad, corrección de registros públicos y setup profesional." },
                    { step: "02", title: "Construcción", desc: "Apertura de cuentas con proveedores estratégicos (Tier 1 & 2) que reportan." },
                    { step: "03", title: "Expansión", desc: "Obtención de tarjetas de crédito comercial y líneas rotativas." },
                    { step: "04", title: "Financiamiento", desc: "Acceso a préstamos bancarios mayores y capital de trabajo." },
                ].map((item, idx) => (
                    <div key={idx} className="step-card">
                        <div className="step-number">{item.step}</div>
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                    </div>
                ))}
            </div>
        </Section>
    );
};

const CTAFinal = () => {
    return (
        <Section className="section-cta">
            <div className="cta-box">
                <h2>¿Listo para separar tus finanzas y crecer?</h2>
                <p>Agenda una llamada de diagnóstico gratuita si tienes dudas, o empieza hoy mismo.</p>
                <div className="cta-actions">
                    <Button variant="primary" size="lg" as={Link} to="/services">Ver Planes</Button>
                    <Button variant="secondary" size="lg" as={Link} to="/contact">Agendar Llamada</Button>
                </div>
            </div>
        </Section>
    );
};

export const Home = () => {
    useSEO("Inicio", "Construye Crédito Comercial Solido y Obtén Financiamiento Real hasta $100k.");
    return (
        <div className="page-home">
            <Hero />
            <TrustBar />
            <Problem />
            <Solution />
            <Packages />
            <Section className="section-reviews">
                <div className="text-center mb-8">
                    <div className="flex-center gap-1 mb-2">
                        {[1, 2, 3, 4, 5].map(i => <Star key={i} size={20} className="text-gold" fill="currentColor" />)}
                    </div>
                    <h3 className="text-xl font-bold">"Increíble servicio y claridad"</h3>
                    <p className="text-secondary">- Cliente Verificado</p>
                </div>
            </Section>
            <FAQ />
            <CTAFinal />
        </div>
    );
};
