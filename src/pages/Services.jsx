
import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Cloud, Smartphone, Lock, Zap } from 'lucide-react';

export const Services = () => {
    const services = [
        {
            icon: <Code className="w-12 h-12" />,
            title: 'Desarrollo Web',
            description: 'Aplicaciones web modernas y responsivas con las últimas tecnologías',
            features: ['React/Vue/Angular', 'Node.js/Python', 'APIs RESTful']
        },
        {
            icon: <Smartphone className="w-12 h-12" />,
            title: 'Apps Móviles',
            description: 'Desarrollo de aplicaciones móviles nativas y multiplataforma',
            features: ['iOS & Android', 'React Native', 'Flutter']
        },
        {
            icon: <Cloud className="w-12 h-12" />,
            title: 'Cloud Solutions',
            description: 'Infraestructura en la nube escalable y segura',
            features: ['AWS/Azure/GCP', 'DevOps', 'CI/CD']
        },
        {
            icon: <Database className="w-12 h-12" />,
            title: 'Bases de Datos',
            description: 'Diseño y optimización de bases de datos',
            features: ['SQL/NoSQL', 'Optimización', 'Migración']
        },
        {
            icon: <Lock className="w-12 h-12" />,
            title: 'Seguridad',
            description: 'Auditorías de seguridad y protección de datos',
            features: ['Pentesting', 'Compliance', 'Encriptación']
        },
        {
            icon: <Zap className="w-12 h-12" />,
            title: 'Optimización',
            description: 'Mejora de rendimiento y optimización de código',
            features: ['Performance', 'SEO', 'Analytics']
        }
    ];

    return (
        <div>
            {/* Header */}
            <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-5xl font-bold mb-4">Nuestros Servicios</h1>
                        <p className="text-xl text-blue-100">
                            Soluciones completas para todas tus necesidades tecnológicas
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow"
                            >
                                <div className="text-blue-600 mb-4">{service.icon}</div>
                                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                                <p className="text-gray-600 mb-4">{service.description}</p>
                                <ul className="space-y-2">
                                    {service.features.map((feature, i) => (
                                        <li key={i} className="flex items-center text-sm text-gray-700">
                                            <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};
