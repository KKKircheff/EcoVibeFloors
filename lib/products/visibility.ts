/**
 * Decides if a product is shown on public pages, from its status.
 * Pure on purpose: the env is passed in, so a script can check every case.
 * Drafts show only when the founder sets SHOW_DRAFTS=1 AND the app is not a production build.
 * Archived products are always hidden.
 */
export function isPublicStatus(
    status: string | undefined,
    env: { SHOW_DRAFTS?: string; NODE_ENV?: string }
): boolean {
    if (status === undefined || status === 'published') return true;
    if (status === 'draft') return env.SHOW_DRAFTS === '1' && env.NODE_ENV !== 'production';
    return false;
}

// Floer is retired. Its docs stay in `products` until scripts/ter-hurne/archive-floer.ts --write has run,
// so public reads hide them before AND after the archive. The admin panel reads through lib/firebase/db.ts and still lists them.
export const RETIRED_COLLECTIONS = ['click-vinyl', 'glue-down-vinyl'] as const;

export function isRetiredProduct(data: { collection?: string; brand?: string }): boolean {
    return (
        (RETIRED_COLLECTIONS as readonly string[]).includes(data.collection ?? '') || data.brand === 'floer'
    );
}
