# Plataforma Éxito Comercial V1

Esta es una plataforma completa para la **formación de empresas (LLC)** y **construcción de crédito corporativo**. Incluye portal de clientes, dashboard administrativo, automatización de tareas y sistema de tickets.

## 🚀 Tecnologías

- **Frontend**: React + Vite + TailwindCSS
- **Backend/DB**: Supabase (Auth, Database, Realtime)
- **Pagos**: Square API
- **Mensajería**: Twilio (WhatsApp)
- **Despliegue**: Vercel (Recomendado)

## 🛠️ Configuración Inicial

### 1. Clonar e Instalar
```bash
git clone <tu-repo>
cd aplicacion-remodel-24-7
npm install
```

### 2. Variables de Entorno
Crea un archivo `.env.local` en la raíz basado en `.env.example`:

```env
# Supabase (Base de datos y Auth)
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key-publica
SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key-secreta # Solo para scripts de servidor/admin

# Square (Pagos)
SQUARE_ACCESS_TOKEN=tu-token-de-acceso
SQUARE_LOCATION_ID=tu-location-id
SQUARE_ENVIRONMENT=sandbox # o production

# Twilio (WhatsApp)
TWILIO_ACCOUNT_SID=tu-sid
TWILIO_AUTH_TOKEN=tu-token
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
```

### 3. Base de Datos (Supabase)
1. Ve a tu proyecto en Supabase > SQL Editor.
2. Copia todo el contenido del archivo `supabase_schema.sql` (en la raíz).
3. Ejecútalo para crear todas las tablas, funciones y políticas de seguridad (RLS).
4. **Importante**: Deshabilita la confirmación de email en Auth > Settings si quieres registros inmediatos para pruebas.

## 🏃‍♂️ Desarrollo Local

```bash
npm run dev
```
La aplicación correrá en `http://localhost:5173`.

## 📂 Estructura del Proyecto

- `/src/pages`: Vistas principales (Home, Dashboard, Legal).
- `/src/components`: Componentes UI reutilizables.
- `/src/layout`: Layouts principales (Público, Dashboard, Legal).
- `/api`: Serverless functions (para Vercel) que manejan pagos y webhooks.
- `/supabase_schema.sql`: Definición completa de la BD.

## 🤖 Automatizaciones

El sistema cuenta con una "Secretaria Virtual":
- **Pago Exitoso**: Pasa al usuario a estado `active` y crea una tarea Admin.
- **Chatbot**: Responde preguntas básicas en el sitio público (`src/data/chatbot-knowledge.js`).
- **Tickets**: Notifica por WhatsApp (simulado) al crear un ticket.

## 🚢 Despliegue en Vercel

1. Instala Vercel CLI: `npm i -g vercel`
2. Ejecuta `vercel` en la raíz.
3. Configura las variables de entorno en el panel de Vercel.
4. ¡Listo! Las funciones en `/api` se desplegarán como Vercel Functions automáticamente.
