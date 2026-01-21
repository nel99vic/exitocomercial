import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    console.error('CRITICAL: Supabase URL or Anon Key is missing. The app will not work.');
}

// Prevent crash if keys are missing
export const supabase = (supabaseUrl && supabaseAnonKey)
    ? createClient(supabaseUrl, supabaseAnonKey)
    : {
        auth: {
            getSession: () => Promise.resolve({ data: { session: null }, error: null }),
            onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => { } } } }),
            signUp: () => {
                const debugParams = `URL=${supabaseUrl ? 'OK' : 'MISSING'}, KEY=${supabaseAnonKey ? 'OK' : 'MISSING'}`;
                return Promise.reject(new Error(`⚠️ ERROR DE CONFIGURACIÓN (${debugParams}). Revisa Vercel env vars.`));
            },
            signInWithPassword: () => {
                const debugParams = `URL=${supabaseUrl ? 'OK' : 'MISSING'}, KEY=${supabaseAnonKey ? 'OK' : 'MISSING'}`;
                return Promise.reject(new Error(`⚠️ ERROR DE CONFIGURACIÓN (${debugParams}). Revisa Vercel env vars.`));
            },
            signOut: () => Promise.resolve({ error: null }),
            getUser: () => Promise.resolve({ data: { user: null } }),
        },
        from: () => ({
            select: () => ({ eq: () => ({ order: () => ({ limit: () => Promise.resolve({ data: [], error: 'Missing API Keys' }) }) }) }),
            insert: () => Promise.resolve({ error: 'Missing API Keys' }),
            update: () => Promise.resolve({ error: 'Missing API Keys' })
        })
    };
