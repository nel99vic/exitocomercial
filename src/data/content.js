export const content = {
  brand: {
    name: "Éxito Comercial",
    domain: "Exitocomercial.shop",
    tagline: "Construye Crédito Comercial y Obtén Financiamiento",
  },
  hero: {
    title: "Obtén hasta $50k-$100k en Crédito Comercial",
    subtitle: "Preparamos tu negocio para financiamiento real en 30-60 días. Sin usar tu crédito personal como garantía principal.",
    ctaPrimary: "Ver Planes",
    ctaSecondary: "Agendar Llamada",
  },
  trustBar: [
    { icon: "Shield", text: "Proceso Claro y Legal" },
    { icon: "Lock", text: "Pagos 100% Seguros" },
    { icon: "Users", text: "Soporte en Español" },
    { icon: "Target", text: "Enfoque Realista" },
  ],
  packages: [
    {
      id: "starter",
      name: "Starter",
      price: 297,
      subtitle: "Setup + Fundamentos",
      description: "Ideal para negocios nuevos que necesitan establecer su identidad comercial correctamente.",
      features: [
        "Auditoría de elegibilidad inicial",
        "Estructura de entidad (LLC/Corp setup check)",
        "Obtención/Verificación de EIN",
        "Registro en 411 y Directorios Clave",
        "Setup de Dun & Bradstreet (D-U-N-S)",
        "Guía de primeros vendor accounts (Tier 1)"
      ],
      cta: "Empezar Ahora"
    },
    {
      id: "growth",
      name: "Growth",
      price: 597,
      popular: true,
      subtitle: "Setup + Build + Seguimiento",
      description: "Para negocios que facturan y quieren escalar sus límites de crédito rápidamente.",
      features: [
        "Todo lo incluido en Starter",
        "Estrategia de Tier 2 (Tarjetas de tienda/combustible)",
        "Optimización de reportes (Experian/Equifax Biz)",
        "Monitoría de puntaje por 3 meses",
        "Soporte por email prioritario",
        "Acceso a lista de prestamistas soft-pull"
      ],
      cta: "Elegir Growth"
    },
    {
      id: "elite",
      name: "Elite",
      price: 997,
      subtitle: "Estrategia + Build + Soporte VIP",
      description: "Servicio completo para maximizar financiamiento bancario y líneas de crédito cash.",
      features: [
        "Todo lo incluido en Growth",
        "Consultoría 1-a-1 mensual",
        "Estrategia para Business Credit Cards (Amex/Chase)",
        "Preparación para Préstamos SBA/Bancarios",
        "Revisión de Flujo de Caja para aprobación",
        "Garantía de acompañamiento de 6 meses"
      ],
      cta: "Aplicar a Elite"
    }
  ],
  faq: [
    {
      q: "¿Es legal este proceso?",
      a: "Totalmente. Utilizamos las leyes y normas establecidas en EE.UU. para separar tu crédito personal del comercial. No hacemos 'limpieza' ilegal ni nada fraudulento."
    },
    {
      q: "¿Cuánto tiempo tarda?",
      a: "El proceso de construcción toma tiempo. Generalmente, verás tus primeros puntajes en 30-45 días, y acceso a crédito mayor en 3-6 meses."
    },
    {
      q: "¿Necesito tener una LLC?",
      a: "Sí, es altamente recomendable. El crédito comercial se construye a nombre de una entidad legal separada de ti. Si no la tienes, te guiamos en el proceso."
    },
    {
      q: "¿Necesito SSN o sirve ITIN?",
      a: "Puedes empezar con ITIN para tu empresa, aunque algunas opciones bancarias avanzadas pueden requerir SSN del garante. Trabajamos con ambos casos."
    }
  ],
  footer: {
    disclaimer: "Éxito Comercial no es un banco, buró de crédito ni agencia gubernamental. Somos una consultora educativa. No garantizamos montos específicos de aprobación ya que dependen del perfil crediticio y las políticas de los prestamistas, las cuales pueden cambiar sin previo aviso.",
    links: [
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Terms of Service", to: "/terms" },
      { label: "Refund Policy", to: "/refund" }
    ]
  }
};
