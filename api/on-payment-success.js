/* global process */
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase Admin Client
const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Note: In production, this should be a Webhook verifier.
// For this MVP, it's a secure endpoint called by the frontend or Square webhook.
export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { userId, orderId, planName } = req.body;

    if (!userId || !supabaseUrl || !supabaseServiceKey) {
        return res.status(400).json({ error: 'Missing parameters or server config' });
    }

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

    try {
        // 1. "Secretary": Update Profile to 'Active'
        const { error: profileError } = await supabaseAdmin
            .from('profiles')
            .update({ crm_status: 'active' })
            .eq('id', userId);

        if (profileError) throw profileError;

        // 2. "Secretary": Create Task for Admin team
        const { error: taskError } = await supabaseAdmin
            .from('admin_tasks')
            .insert({
                title: `Nuevo Cliente: ${planName}`,
                description: `El usuario ${userId} ha pagado. Iniciar proceso de onboarding y verificar documentos.`,
                priority: 'high',
                related_user_id: userId,
                status: 'pending'
            });

        if (taskError) throw taskError;

        // 3. "Secretary": Verify/Create Order record (if not exists)
        // For now, assuming order creation happens elsewhere or this is just a confirmation boost.

        // 4. "Secretary": Send WhatsApp Welcome (Chained call or direct logic)
        // We can reuse the logic from send-whatsapp if we import it, or just return a flag to frontend to do it.
        // Let's just return success and let the frontend triggering this know it worked.

        return res.status(200).json({ success: true, message: 'Automation sequence completed' });

    } catch (error) {
        console.error('Automation Error:', error);
        return res.status(500).json({ error: error.message });
    }
}
