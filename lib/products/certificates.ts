import type { Product } from '@/types/products';
import { toRouteCollection } from './catalogue';

// NOT FloorScore: validity is not confirmed. Not DROPitEASY / Tongue & Groove: how they work is unverified.
export const CERTIFICATES = ['voc-a-plus', 'pefc', 'epd', 'blue-angel', 'fsc'] as const;
export const TECHNOLOGIES = [
    'nature-protec-evo',
    'nature-protec-olio',
    'clickiteasy',
    'clickiteasy-pro',
    'clickiteasy-hb',
    'lockiteasy',
    'smartconnect-pro-aqua',
    'multisense-protec',
    'corundum-surface',
    'talcusan',
    'aqua-seal',
    'wood-powder',
] as const;

export type CertificateId = (typeof CERTIFICATES)[number];
export type TechnologyId = (typeof TECHNOLOGIES)[number];
export type CertOrTechId = CertificateId | TechnologyId;

/**
 * Regex sources of the names as they appear in BG and EN texts. Case-sensitive: acronyms must match exactly.
 * Top-level `|` separates names (splitCertText sorts them longest-first), so never nest a group with `|`.
 */
export const CERT_PATTERNS: Record<CertOrTechId, string> = {
    'voc-a-plus': 'VOC A\\+',
    pefc: 'PEFC',
    epd: 'EPD',
    'blue-angel': 'Blue Angel|Blauer Engel|Син ангел|Синия ангел|Синият ангел',
    fsc: 'FSC®?',
    'nature-protec-evo': 'Nature Protec EVO|EVO Protec|EVO',
    'nature-protec-olio': 'Nature Protec OLIO|OLIO Protec|OLIO',
    clickiteasy: 'CLICKitEASY',
    'clickiteasy-pro': 'CLICKitEASY Pro',
    'clickiteasy-hb': 'CLICKitEASY HB',
    lockiteasy: 'LOCKitEASY',
    'smartconnect-pro-aqua': 'SmartConnect Pro Aqua',
    'multisense-protec': 'MultiSense Protec',
    'corundum-surface': 'Corundum surface|Повърхност с корунд|Corundum|corundum|корунд',
    talcusan: 'Talcusan®?',
    'aqua-seal': 'Aqua Seal',
    'wood-powder': 'Wood Powder',
};

const isYes = (v: unknown): boolean => /^(yes|ja)$/i.test(String(v ?? '').trim());

const toList = (v: unknown): string[] =>
    Array.isArray(v) ? v.map(String) : typeof v === 'string' && v ? [v] : [];

const general = (p: Product): Record<string, string> | undefined => p.specifications?.general;

/** The product's own description and feature bullets, both languages (fallback source only). */
function ownTexts(p: Product): string {
    return (['bg', 'en'] as const)
        .flatMap((l) => [p.i18n?.[l]?.description ?? '', ...(p.i18n?.[l]?.features ?? [])])
        .join('\n');
}

function idsFoundInText<T extends CertOrTechId>(p: Product, ids: readonly T[]): T[] {
    const text = ownTexts(p);
    return ids.filter((id) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${CERT_PATTERNS[id]})(?![\\p{L}\\p{N}])`, 'u').test(text));
}

/**
 * Certificates of one product. Structured data first. Why not `certifications.environmental` for
 * catalogue docs: the import keeps the supplier's "n.a." string there, which would show a Blue Angel
 * the product does not have. So docs with `general` are read from `general` only.
 */
export function productCertificates(p: Product): CertificateId[] {
    const g = general(p);
    const found = new Set<CertificateId>();

    if (g) {
        if (g.VOC === 'A+') found.add('voc-a-plus');
        if (isYes(g.PEFC)) found.add('pefc');
        if (isYes(g.FSC)) found.add('fsc');
        if (isYes(g.EPD)) found.add('epd');
        if (/^\d/.test(String(g['Blue Angel'] ?? '').trim())) found.add('blue-angel');
    } else {
        const c = p.specifications?.certifications;
        const environmental = toList(c?.environmental).map((s) => s.toLowerCase());
        const emissions = toList(c?.emissions);
        if (environmental.length || emissions.length) {
            if (environmental.includes('blue angel')) found.add('blue-angel');
            if (environmental.includes('fsc')) found.add('fsc');
            if (environmental.includes('pefc')) found.add('pefc');
            if (emissions.some((e) => /\bA\+$/.test(e.trim()))) found.add('voc-a-plus');
        } else {
            idsFoundInText(p, CERTIFICATES).forEach((id) => found.add(id));
        }
    }
    return CERTIFICATES.filter((id) => found.has(id));
}

const CONNECTION_TO_TECH: Record<string, TechnologyId> = {
    CLICKitEASY: 'clickiteasy',
    'CLICKitEASY Pro': 'clickiteasy-pro',
    'CLICKitEASY HB': 'clickiteasy-hb',
    LOCKitEASY: 'lockiteasy',
    'SmartConnect Pro Aqua': 'smartconnect-pro-aqua',
};

/** Technologies of one product, only those that product data shows reliably. */
export function productTechnologies(p: Product): TechnologyId[] {
    const g = general(p);
    const found = new Set<TechnologyId>();
    const connection = String(g?.Connection ?? p.specifications?.installation?.clickSystem ?? '').trim();
    const connectionId = CONNECTION_TO_TECH[connection];
    if (connectionId) found.add(connectionId);

    const finish = String(g?.['Surface finish'] ?? '').trim().toUpperCase();
    const slugToken = /(^|-)(evo|olio)(-|$)/.exec(p.slug)?.[2];
    const surface = finish.startsWith('EVO') ? 'evo' : finish.startsWith('OLIO') ? 'olio' : (p.series ?? slugToken ?? '');
    if (surface === 'evo') found.add('nature-protec-evo');
    if (surface === 'olio') found.add('nature-protec-olio');

    if (g?.['Product range'] === 'Avatara Design Floor') {
        found.add('multisense-protec');
        found.add('talcusan');
    }
    // Dureco data has no corundum field: every Dureco floor has the corundum top layer (fact sheet).
    if (p.collection === 'dureco') found.add('corundum-surface');
    if (p.collection === 'hybrid-wood') {
        found.add('wood-powder');
        // Planks are wet-room safe; herringbone (HB) is not.
        if (connectionId === 'clickiteasy-pro') found.add('aqua-seal');
    }

    // No structured source at all (e.g. DIG): fall back to the product's own texts.
    if (!g && !connectionId && !p.collection.startsWith('hybrid') && found.size === 0) {
        idsFoundInText(p, TECHNOLOGIES).forEach((id) => found.add(id));
    }
    return TECHNOLOGIES.filter((id) => found.has(id));
}

export interface CertSegment {
    text: string;
    id?: CertOrTechId;
}

/**
 * Splits a text so every name of an id in `ids` becomes its own segment.
 * Longest names first, so "CLICKitEASY Pro" wins over "CLICKitEASY". Only the given ids are linked.
 */
export function splitCertText(text: string, ids: readonly string[]): CertSegment[] {
    const known = (Object.keys(CERT_PATTERNS) as CertOrTechId[]).filter((id) => ids.includes(id));
    if (known.length === 0 || !text) return [{ text }];

    // One alternative per name, so a match maps back to its id.
    const alternatives = known
        .flatMap((id) => CERT_PATTERNS[id].split('|').map((source) => ({ id, source })))
        .sort((a, b) => b.source.length - a.source.length);
    const matchers = alternatives.map((a) => ({
        id: a.id,
        re: new RegExp(`^(?:${a.source})$`, 'u'),
    }));
    const big = new RegExp(
        `(?<![\\p{L}\\p{N}])(${alternatives.map((a) => a.source).join('|')})(?![\\p{L}\\p{N}])`,
        'gu'
    );

    const segments: CertSegment[] = [];
    let last = 0;
    for (const m of text.matchAll(big)) {
        const start = m.index ?? 0;
        if (start > last) segments.push({ text: text.slice(last, start) });
        const id = matchers.find((x) => x.re.test(m[0]))?.id;
        segments.push(id ? { text: m[0], id } : { text: m[0] });
        last = start + m[0].length;
    }
    if (last < text.length) segments.push({ text: text.slice(last) });
    return segments;
}

export interface CertUsage {
    /** Public URL folder (parquet, spc ...). */
    route: string;
    count: number;
}

/**
 * Where each certificate / technology is found: product count per category, biggest first.
 * Computed from the same detection the product pages use, so the page and the numbers never disagree.
 */
export function certUsageByCategory(products: Product[]): Map<CertOrTechId, CertUsage[]> {
    const counts = new Map<CertOrTechId, Map<string, number>>();
    for (const p of products) {
        const route = toRouteCollection(p.collection);
        for (const id of [...productCertificates(p), ...productTechnologies(p)]) {
            const perRoute = counts.get(id) ?? new Map<string, number>();
            perRoute.set(route, (perRoute.get(route) ?? 0) + 1);
            counts.set(id, perRoute);
        }
    }
    const result = new Map<CertOrTechId, CertUsage[]>();
    for (const [id, perRoute] of counts) {
        result.set(
            id,
            [...perRoute].map(([route, count]) => ({ route, count })).sort((a, b) => b.count - a.count)
        );
    }
    return result;
}
