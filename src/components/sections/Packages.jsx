import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { content } from '../../data/content';
import './Packages.css';

export const Packages = () => {
    return (
        <Section id="packages" className="section-packages">
            <div className="text-center mb-12">
                <h2 className="section-title">Planes Transparentes</h2>
                <p className="section-subtitle">Elige el nivel de soporte que tu negocio necesita.</p>
            </div>
            <div className="packages-grid">
                {content.packages.map((pkg) => (
                    <Card key={pkg.id} className={`package-card ${pkg.popular ? 'popular' : ''}`}>
                        {pkg.popular && <div className="popular-badge">Más Elegido</div>}
                        <div className="pkg-header">
                            <h3>{pkg.name}</h3>
                            <p className="pkg-subtitle">{pkg.subtitle}</p>
                            <div className="pkg-price">
                                <span className="currency">$</span>
                                <span className="amount">{pkg.price}</span>
                                <span className="period">/único</span>
                            </div>
                            <p className="pkg-desc">{pkg.description}</p>
                        </div>
                        <div className="pkg-features">
                            {pkg.features.map((feat, i) => (
                                <div key={i} className="feature-item">
                                    <CheckCircle2 size={18} className="text-gold flex-shrink-0" />
                                    <span>{feat}</span>
                                </div>
                            ))}
                        </div>
                        <div className="pkg-action">
                            <Button
                                variant={pkg.popular ? 'primary' : 'outline'}
                                className="btn--full"
                                as={Link}
                                to={`/checkout?plan=${pkg.id}`}
                            >
                                {pkg.cta}
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
        </Section>
    );
};
