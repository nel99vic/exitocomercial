/* global process */
import twilio from 'twilio';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { to, body } = req.body;

    if (!to || !body) {
        return res.status(400).json({ error: 'Missing "to" or "body"' });
    }

    // Check for credentials
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const fromNumber = process.env.TWILIO_WHATSAPP_NUMBER || 'whatsapp:+14155238886'; // Default sandbox

    // "Test Mode" Logic
    const isTestMode = !accountSid || !authToken || accountSid.includes('TEST');

    if (isTestMode) {
        console.log(`[MOCK WHATSAPP] To: ${to} | Body: ${body}`);
        return res.status(200).json({
            success: true,
            sid: 'SM_MOCK_' + Math.random().toString(36).substring(7),
            status: 'queued',
            mock: true
        });
    }

    try {
        const client = twilio(accountSid, authToken);

        // Ensure numbers are formatted for WhatsApp (e.g., "whatsapp:+1234567890")
        // For this implementation, we assume the frontend sends the number, likely needing formatting.
        // If 'to' doesn't start with whatsapp:, we prepend it.
        const formattedTo = to.startsWith('whatsapp:') ? to : `whatsapp:${to}`;

        const message = await client.messages.create({
            from: fromNumber,
            to: formattedTo,
            body: body
        });

        return res.status(200).json({ success: true, sid: message.sid, status: message.status });
    } catch (error) {
        console.error('Twilio Error:', error);
        return res.status(500).json({ error: error.message });
    }
}
