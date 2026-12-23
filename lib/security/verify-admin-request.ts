/**
 * Server-side admin gate for server actions. The admin area's own guard runs only
 * in the browser, so every action that touches secret data must call this first.
 */
import 'server-only';
import { headers } from 'next/headers';
import { getAuth } from 'firebase-admin/auth';
import { adminDb } from '@/lib/firebase-admin';
import { isAdminEmail } from '@/lib/admin-config';

const ALLOWED_ORIGINS = new Set([
    'https://ecovibefloors.com',
    'https://www.ecovibefloors.com',
    ...(process.env.NODE_ENV !== 'production' ? ['http://localhost:3000', 'http://127.0.0.1:3000'] : []),
]);

export type AdminCheck = { ok: true } | { ok: false; error: 'forbidden' | 'unauthorized' };

export async function verifyAdminRequest(idToken: unknown): Promise<AdminCheck> {
    const origin = (await headers()).get('origin') ?? '';
    if (!ALLOWED_ORIGINS.has(origin)) return { ok: false, error: 'forbidden' };

    if (typeof idToken !== 'string' || idToken.length === 0 || idToken.length > 4096) {
        return { ok: false, error: 'unauthorized' };
    }

    try {
        const decoded = await getAuth().verifyIdToken(idToken);
        // An unverified email proves nothing: anyone can sign up with somebody else's address.
        if (!decoded.email_verified || !isAdminEmail(decoded.email)) return { ok: false, error: 'forbidden' };
        // Same gate as AdminGuard: the Firestore role is the real source of truth.
        const user = await adminDb.collection('users').doc(decoded.uid).get();
        if (user.data()?.role !== 'admin') return { ok: false, error: 'forbidden' };
        return { ok: true };
    } catch {
        return { ok: false, error: 'unauthorized' };
    }
}
