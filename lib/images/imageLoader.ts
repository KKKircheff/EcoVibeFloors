'use client';

import { LIGHT_WIDTHS, lightCopyUrl } from './lightCopies';

/**
 * Global next/image loader (next.config.ts): picks a ready-made light copy instead of resizing on the server.
 * Wider than the largest copy (zoom, sharp screens) = the original. Files from public/ are served as they are.
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }): string {
    const copy = LIGHT_WIDTHS.find((w) => width <= w);
    // Dev only: Next warns "does not implement width" when it gets `src` back unchanged. The # part is never sent
    // to the server and is the same for every width, so one file stays one download.
    if (process.env.NODE_ENV === 'development' && src.startsWith('/')) return `${src}#local`;
    return copy ? lightCopyUrl(src, copy) : src;
}
