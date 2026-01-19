/* global process */
import { Client, Environment } from 'square';
import { createClient } from '@supabase/supabase-js';

// Initialize Square Client
// Note: In a real Vercel Edge/Serverless environment, ensure these ENVs are set.
const square = new Client({
    accessToken: process.env.SQUARE_ACCESS_TOKEN,
    environment: process.env.NODE_ENV === 'production' ? Environment.Production : Environment.Sandbox,
});

// Initialize Supabase Admin Client (for checking legal consents securely)
const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.SUPABASE_SERVICE_ROLE_KEY || ''
);

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { userId, productId } = req.body;

    if (!userId) {
        return res.status(400).json({ error: 'Missing userId' });
    }

    try {
        // 1. Verify Contract Signature
        // We use the admin client to bypass any potential RLS issues, though user should be able to read own consents.
        // Using admin guarantees we find it if it exists.
        const { data: consent, error: consentError } = await supabaseAdmin
            .from('legal_consents')
            .select('id')
            .eq('user_id', userId)
            .single();

        if (consentError || !consent) {
            return res.status(403).json({
                error: 'Legal contract not signed',
                code: 'CONTRACT_REQUIRED',
                redirect: '/legal'
            });
        }

        // 2. Create Square Checkout Link
        // In production, you would fetch the price from your DB based on productId.
        // Hardcoded here for the $297 package as requested.
        const priceAmount = 29700; // $297 in cents

        const { result } = await square.checkoutApi.createPaymentLink({
            idempotencyKey: crypto.randomUUID(),
            order: {
                locationId: process.env.SQUARE_LOCATION_ID,
                lineItems: [
                    {
                        name: 'Credit Building Package',
                        quantity: '1',
                        basePriceMoney: {
                            amount: BigInt(priceAmount),
                            currency: 'USD'
                        }
                    }
                ],
                metadata: {
                    userId: userId,
                    productId: productId || 'default_package'
                }
            },
            checkoutOptions: {
                redirectUrl: `${process.env.APP_BASE_URL}/success`,
            }
        });

        return res.status(200).json({ url: result.paymentLink.url });

    } catch (error) {
        console.error('Square Checkout Error:', error);
        // Handle JSON serialization of BigInt if necessary (JSON.stringify fails with BigInt)
        // Square SDK might return BigInts.
        const errorMessage = error.message || 'Internal Server Error';
        return res.status(500).json({ error: errorMessage });
    }
}
