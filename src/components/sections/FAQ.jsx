import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Section } from '../ui/Section';
import { content } from '../../data/content';
import './FAQ.css';

export const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);
    const toggle = (idx) => setOpenIndex(openIndex === idx ? null : idx);

    return (
        <Section className="section-faq" background="secondary">
            <div className="faq-container">
                <div className="text-center mb-12">
                    <h2 className="section-title">Preguntas Frecuentes</h2>
                </div>
                <div className="faq-list">
                    {content.faq.map((item, idx) => (
                        <div key={idx} className={`faq-item ${openIndex === idx ? 'open' : ''}`}>
                            <button className="faq-question" onClick={() => toggle(idx)}>
                                <span>{item.q}</span>
                                {openIndex === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                            </button>
                            <div className="faq-answer">
                                <div className="faq-answer-inner">
                                    {item.a}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
};
