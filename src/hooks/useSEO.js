import { useEffect } from 'react';

export const useSEO = (title, description, image) => {
    useEffect(() => {
        // Title
        document.title = `${title} | Éxito Comercial`;

        // Helper to set meta tags
        const setMeta = (name, content, attribute = 'name') => {
            let element = document.querySelector(`meta[${attribute}='${name}']`);
            if (!element) {
                element = document.createElement('meta');
                element.setAttribute(attribute, name);
                document.head.appendChild(element);
            }
            element.content = content || '';
        };

        // Description
        setMeta('description', description || "Construye crédito comercial y obtén financiamiento real para tu negocio.");

        // Open Graph
        setMeta('og:title', `${title} | Éxito Comercial`, 'property');
        setMeta('og:description', description || "Construye crédito comercial y obtén financiamiento real para tu negocio.", 'property');
        setMeta('og:image', image || '/og-image-default.jpg', 'property');
        setMeta('og:type', 'website', 'property');
        setMeta('og:site_name', 'Éxito Comercial', 'property');

        // Twitter
        setMeta('twitter:card', 'summary_large_image');
        setMeta('twitter:title', `${title} | Éxito Comercial`);
        setMeta('twitter:description', description);

    }, [title, description, image]);
};
