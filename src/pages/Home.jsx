
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Shield, TrendingUp } from 'lucide-react';

export const Home = () => {
    const features = [
        {
            icon: <Zap className="w-8 h-8" />,
            title: 'Rápido y Eficiente',
            description: 'Optimizamos tus procesos para maximizar resultados'
        },
        {
            icon: <Shield className="w-8 h-8" />,
            title: 'Seguro y Confiable',
            description: 'Protección de datos de nivel empresarial'
        },
        {
            icon: <TrendingUp className="w-8 h-8" />,
            title: 'Escalable',
            description: 'Crece con tu negocio sin limitaciones'
        }
    ];

    return (
        <div>
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                <div className="container mx-auto px-4 py-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl mx-auto text-center"
                    >
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
                            Bienvenido a VoidZenith
                        </h1>
                        <p className="text-xl md:text-2xl mb-8 text-blue-100">
                            Soluciones tecnológicas innovadoras que impulsan tu negocio al siguiente nivel
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/services"
                                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center justify-center"
                            >
                                Ver Servicios
                                <ArrowRight className="ml-2" size={20} />
                            </Link>
                            <Link
                                to="/contact"
                                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center"
                            >
                                Contactar
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4">¿Por qué VoidZenith?</h2>
                        <p className="text-xl text-gray-600">
                            Características que nos hacen diferentes
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                            >
                                <div className="text-blue-600 mb-4">{feature.icon}</div>
                                <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
                                <p className="text-gray-600">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-blue-600 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6">
                        ¿Listo para comenzar?
                    </h2>
                    <p className="text-xl mb-8 text-blue-100">
                        Únete a cientos de clientes satisfechos
                    </p>
                    <Link
                        to="/auth"
                        className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-block"
                    >
                        Comenzar Ahora
                    </Link>
                </div>
            </section>
        </div>
    );
};
