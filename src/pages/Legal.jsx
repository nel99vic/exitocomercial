import React from 'react';
import { LegalLayout } from '../components/layout/LegalLayout';

export const Privacy = () => (
    <LegalLayout title="Política de Privacidad">
        <h3 className="text-xl font-bold mb-4">1. Recopilación de Información</h3>
        <p className="mb-4">
            En Éxito Comercial, recopilamos información personal que usted nos proporciona voluntariamente, como su nombre, dirección de correo electrónico, número de teléfono y detalles de su negocio, cuando se registra en nuestros servicios o se comunica con nosotros.
        </p>
        <h3 className="text-xl font-bold mb-4">2. Uso de la Información</h3>
        <p className="mb-4">
            Utilizamos su información para:
            <ul className="list-disc pl-6 mt-2 space-y-2">
                <li>Proveer y administrar los servicios de formación de empresas y crédito corporativo.</li>
                <li>Comunicarnos con usted sobre el estado de sus trámites.</li>
                <li>Mejorar nuestros productos y servicios.</li>
                <li>Cumplir con obligaciones legales y regulatorias.</li>
            </ul>
        </p>
        <h3 className="text-xl font-bold mb-4">3. Protección de Datos</h3>
        <p className="mb-4">
            Implementamos medidas de seguridad técnicas y organizativas apropiadas para proteger sus datos personales contra el acceso no autorizado, la alteración, divulgación o destrucción.
        </p>
    </LegalLayout>
);

export const Terms = () => (
    <LegalLayout title="Términos de Servicio">
        <h3 className="text-xl font-bold mb-4">1. Aceptación de los Términos</h3>
        <p className="mb-4">
            Al acceder y utilizar los servicios de Éxito Comercial, usted acepta cumplir y estar sujeto a estos términos. Si no está de acuerdo con alguna parte de los términos, no podrá acceder al servicio.
        </p>
        <h3 className="text-xl font-bold mb-4">2. Descripción del Servicio</h3>
        <p className="mb-4">
            Éxito Comercial ofrece servicios de consultoría y gestión para la formación de entidades legales (LLCs) y la construcción de crédito comercial. No garantizamos la aprobación de créditos específicos por terceros, ya que esto depende de las políticas de cada prestamista.
        </p>
        <h3 className="text-xl font-bold mb-4">3. Limitación de Responsabilidad</h3>
        <p className="mb-4">
            En ningún caso Éxito Comercial, ni sus directores, empleados o agentes, serán responsables por daños indirectos, punitivos, incidentales, especiales, consecuentes o ejemplares, incluidos, entre otros, daños por pérdida de beneficios.
        </p>
    </LegalLayout>
);

export const Refund = () => (
    <LegalLayout title="Política de Reembolso">
        <h3 className="text-xl font-bold mb-4">Garantía de Satisfacción</h3>
        <p className="mb-4">
            Nos esforzamos por ofrecer un servicio de excelencia. Si hemos cometido un error en la presentación de sus documentos de formación que resulta en un rechazo por parte del estado, corregiremos el error sin costo adicional o reembolsaremos nuestros honorarios de servicio.
        </p>
        <h3 className="text-xl font-bold mb-4">Servicios No Reembolsables</h3>
        <p className="mb-4">
            Tenga en cuenta que las tarifas estatales, tasas de presentación y costos de terceros pagados en su nombre no son reembolsables una vez que se han desembolsado. Los servicios de consultoría ya prestados tampoco son reembolsables.
        </p>
    </LegalLayout>
);

export const Disclaimer = () => (
    <LegalLayout title="Descargo de Responsabilidad">
        <div className="bg-red-500/10 border border-red-500/30 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold mb-2 text-red-400">Aviso Importante</h3>
            <p>
                Éxito Comercial NO es un banco, prestamista ni asesor financiero autorizado. Somos una empresa de educación y consultoría en gestión empresarial.
            </p>
        </div>
        <h3 className="text-xl font-bold mb-4">Naturaleza Educativa</h3>
        <p className="mb-4">
            Toda la información proporcionada en nuestro sitio web y servicios es solo para fines educativos e informativos. No debe interpretarse como asesoramiento legal o financiero profesional.
        </p>
        <h3 className="text-xl font-bold mb-4">Resultados</h3>
        <p className="mb-4">
            Los resultados pasados de nuestros clientes no garantizan resultados futuros. El éxito en la obtención de crédito comercial depende de múltiples factores, incluyendo su historial de pagos, ingresos y gestión empresarial.
        </p>
    </LegalLayout>
);
