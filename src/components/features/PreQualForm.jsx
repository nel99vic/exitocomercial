import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ChevronRight, ChevronLeft, Check } from 'lucide-react';

const questions = [
    {
        id: 'entity',
        question: '¿Qué tipo de entidad tienes?',
        options: ['LLC', 'Corporation (S/C)', 'Sole Proprietorship', 'No tengo aún']
    },
    {
        id: 'time',
        question: '¿Cuánto tiempo lleva operando tu negocio?',
        options: ['Menos de 6 meses', '6-24 meses', 'Más de 2 años', 'Aún no opera']
    },
    {
        id: 'revenue',
        question: '¿Cuál es tu ingreso mensual promedio?',
        options: ['0 - $5k', '$5k - $25k', '$25k - $100k', '$100k+']
    },
    {
        id: 'ein',
        question: '¿Tienes un número EIN (Tax ID)?',
        options: ['Sí', 'No', 'No estoy seguro']
    }
];

export const PreQualForm = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSelect = (option) => {
        setAnswers({ ...answers, [questions[step].id]: option });
        if (step < questions.length - 1) {
            setStep(step + 1);
        } else {
            handleSubmit();
        }
    };

    const handleSubmit = () => {
        setIsSubmitting(true);
        // Simulate analysis logic
        setTimeout(() => {
            // Logic: If "No tengo aún" or "No EIN" -> Recommendation: Starter
            // If established -> Recommendation: Growth/Elite
            const needsFoundation = answers.entity === 'No tengo aún' || answers.entity === 'Sole Proprietorship' || answers.ein === 'No';
            const recommendedPlan = needsFoundation ? 'starter' : 'growth';

            // Navigate to results or checkout with param
            // For now, let's redirect to Services with a recommendation param (or checkout directly)
            // Per prompt: "Si listo: CTA a Growth/Elite, Si no listo: CTA a Starter"
            if (recommendedPlan === 'starter') {
                navigate('/services?recommendation=starter');
            } else {
                navigate('/services?recommendation=growth');
            }
        }, 1500);
    };

    return (
        <Card className="max-w-xl mx-auto p-8 relative overflow-hidden">
            {!isSubmitting ? (
                <>
                    <div className="mb-6">
                        <div className="flex justify-between text-sm text-secondary mb-2">
                            <span>Paso {step + 1} de {questions.length}</span>
                            <span>{Math.round(((step + 1) / questions.length) * 100)}%</span>
                        </div>
                        <div className="h-1 bg-gray-700 rounded-full">
                            <div
                                className="h-full bg-gold transition-all duration-300 rounded-full"
                                style={{ width: `${((step + 1) / questions.length) * 100}%`, backgroundColor: 'var(--color-accent-gold)' }}
                            ></div>
                        </div>
                    </div>

                    <h3 className="text-2xl font-bold mb-8 text-center">{questions[step].question}</h3>

                    <div className="space-y-3">
                        {questions[step].options.map((opt, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleSelect(opt)}
                                style={{
                                    width: '100%',
                                    textAlign: 'left',
                                    padding: '1rem 1.5rem',
                                    marginBottom: '10px',
                                    backgroundColor: 'var(--color-bg-secondary)', // Lighter card bg
                                    border: '1px solid #444', // Visible border
                                    borderRadius: '8px',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = 'var(--color-accent-gold)';
                                    e.currentTarget.style.backgroundColor = '#333';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = '#444';
                                    e.currentTarget.style.backgroundColor = 'var(--color-bg-secondary)';
                                }}
                            >
                                <span className="font-bold text-lg">{opt}</span>
                                <ChevronRight className="text-gold" size={24} />
                            </button>
                        ))}
                    </div>

                    {step > 0 && (
                        <button
                            onClick={() => setStep(step - 1)}
                            className="mt-6 text-sm text-secondary hover:text-white flex items-center gap-1 mx-auto"
                        >
                            <ChevronLeft size={16} /> Atrás
                        </button>
                    )}
                </>
            ) : (
                <div className="py-12 text-center">
                    <div className="inline-block animate-spin mb-4 text-gold">
                        {/* Spinner icon or custom CSS spinner */}
                        <div style={{ width: 40, height: 40, border: '3px solid rgba(255,255,255,0.1)', borderTopColor: 'var(--color-accent-gold)', borderRadius: '50%' }}></div>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Analizando tu perfil...</h3>
                    <p className="text-secondary">Encontramos el plan perfecto para ti.</p>
                </div>
            )}
        </Card>
    );
};
