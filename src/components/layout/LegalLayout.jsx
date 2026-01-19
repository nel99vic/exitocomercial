import React from 'react';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';

export const LegalLayout = ({ title, children }) => {
    return (
        <div className="page-legal min-h-screen bg-background">
            <Section className="section-padding">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center text-primary">{title}</h1>
                    <Card className="p-8 md:p-12 text-gray-300 leading-relaxed">
                        {children}
                    </Card>
                </div>
            </Section>
        </div>
    );
};
