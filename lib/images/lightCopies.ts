/**
 * Every product photo in Storage has two light copies next to the original:
 *   products/<collection>/<pattern>/<sku>/full/<name>    original (up to 3480 px)
 *   products/<collection>/<pattern>/<sku>/w640/<name>    640 px
 *   products/<collection>/<pattern>/<sku>/w1200/<name>   1200 px
 * They are made once by `npm run images:light`, not on every request: the App Hosting image optimizer would use
 * the small App Hosting traffic quota (10 GB/month), Storage gives 100 GB/month free.
 * Pure on purpose: the browser, the server and the script share it.
 */
export const LIGHT_WIDTHS = [640, 1200] as const;
export type LightWidth = (typeof LIGHT_WIDTHS)[number];

const FULL_PATH = /^products\/.+\/full\/[^/]+$/;

/** Storage path of a light copy, or null when the path is not an original product photo. */
export function lightCopyPath(fullPath: string, width: LightWidth): string | null {
    if (!FULL_PATH.test(fullPath)) return null;
    return fullPath.replace(/\/full\/([^/]+)$/, `/w${width}/$1`);
}

/** Same for a Storage download URL. Any other URL comes back unchanged. */
export function lightCopyUrl(url: string, width: LightWidth): string {
    const match = url.match(/^(https:\/\/firebasestorage\.googleapis\.com\/v0\/b\/[^/]+\/o\/)([^?]+)(.*)$/);
    if (!match) return url;
    const path = lightCopyPath(decodeURIComponent(match[2]), width);
    return path ? `${match[1]}${encodeURIComponent(path)}${match[3]}` : url;
}
