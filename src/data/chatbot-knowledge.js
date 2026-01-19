// Strict Knowledge Base for the Chatbot
// The bot will ONLY answer based on these entries.

export const COMPANY_KNOWLEDGE = [
    {
        keywords: ['hola', 'buenos', 'buenas', 'hi', 'hello'],
        answer: "¡Hola! Soy el asistente virtual de Éxito Comercial. Puedo responder preguntas sobre nuestros servicios de crédito corporativo, LLCs y financiamiento. ¿En qué te ayudo?"
    },
    {
        keywords: ['precio', 'costo', 'pagar', 'cuanto', 'vale', 'planes'],
        answer: "Nuestros precios varían según el paquete:\n1. **Fast Track**: Para empresas que necesitan crédito rápido.\n2. **Corporativo**: Estructuración completa de LLC y crédito.\nPuedes ver detalles en la sección de Servicios o registrarte para ver precios exactos."
    },
    {
        keywords: ['llc', 'compañia', 'empresa', 'crear', 'incorporar'],
        answer: "Ayudamos a formar tu LLC en Estados Unidos, incluyendo la obtención del EIN y registro estatal. Es el primer paso para construir crédito corporativo."
    },
    {
        keywords: ['credito', 'credit', 'score', 'puntos', 'dun', 'bradstreet'],
        answer: "Nos especializamos en construir crédito corporativo (Business Credit) separado de tu crédito personal. Trabajamos con Dun & Bradstreet, Experian Business y Equifax Business para generar tu Paydex Score."
    },
    {
        keywords: ['tiempo', 'tarda', 'demora', 'cuando'],
        answer: "El proceso de formación de LLC toma entre 5-10 días hábiles. La construcción de un perfil de crédito sólido (Tier 1 a Tier 2) generalmente toma de 3 a 6 meses siguiendo nuestra metodología."
    },
    {
        keywords: ['requisitos', 'necesito', 'documentos'],
        answer: "Para comenzar, necesitas una identificación válida (Pasaporte o Licencia). Nosotros nos encargamos de obtener tu EIN y registrar la entidad. No necesitas SSN para ciertos tipos de estructuras."
    },
    {
        keywords: ['contacto', 'humano', 'persona', 'soporte', 'asesor'],
        answer: "Si necesitas hablar con un agente humano, por favor usa el botón de WhatsApp en la esquina o regístrate para abrir un ticket de soporte en tu panel de cliente."
    },
    {
        keywords: ['garantia', 'seguro', 'devolucion', 'reembolso'],
        answer: "Ofrecemos una garantía de satisfacción en la correcta presentación de documentos. Consulta nuestros Términos y Condiciones para detalles sobre reembolsos."
    },
    {
        keywords: ['financiacion', 'prestamo', 'dinero', 'fondeo'],
        answer: "Nuestro objetivo es prepararte para obtener financiación. Una vez construido tu crédito corporativo (Paydex 80+), te conectamos con instituciones que ofrecen líneas de crédito, tarjetas y préstamos, pero nosotros NO somos un banco."
    }
];

export const DEFAULT_ANSWER = "Lo siento, solo puedo responder preguntas sobre nuestros servicios de crédito y formación de empresas. Para consultas específicas fuera de este tema, por favor contacta a soporte.";
