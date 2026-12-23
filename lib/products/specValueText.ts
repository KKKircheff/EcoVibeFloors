// next-intl's typed translator has strict key types; this helper builds keys at run time, so it takes a loose shape.
/* eslint-disable @typescript-eslint/no-explicit-any */
interface SpecTranslator {
    (key: any, values?: any): string;
    has(key: any): boolean;
}

const YEARS = /^(\d+)\s*years?$/i;

/** Message key for a raw English value: "4-sided micro bevel" and "4-sided-micro-bevel" both give "4-sided-micro-bevel". */
export function specValueSlug(raw: string): string {
    return raw
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

/**
 * Supplier spec values are English text in Firestore (read only). This turns them into the page language at display time,
 * from `products.specValues.text.*`. A value with no message key stays as it is (names like "CLICKitEASY" are not words).
 * `t` is the translator of the `products` namespace.
 */
export function localizeSpecValue(raw: string, t: SpecTranslator): string {
    const value = raw.trim();
    const years = YEARS.exec(value);
    if (years) return t('specValues.text.years', { count: Number(years[1]) });

    const key = `specValues.text.${specValueSlug(value)}`;
    return t.has(key) ? t(key) : raw;
}
