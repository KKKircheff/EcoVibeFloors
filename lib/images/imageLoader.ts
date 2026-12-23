'use client';

import { LIGHT_WIDTHS, lightCopyUrl } from './lightCopies';

/**
 * Global next/image loader (next.config.ts): picks a ready-made light copy instead of resizing on the server.
 * Wider than the largest copy (zoom, sharp screens) = the original. Files from public/ are served as they are.
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }): string {
    const copy = LIGHT_WIDTHS.find((w) => width <= w);
    return copy ? lightCopyUrl(src, copy) : src;
}
