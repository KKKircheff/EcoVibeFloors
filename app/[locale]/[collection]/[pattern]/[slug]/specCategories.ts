import type { SpecCategory } from '@/components/organisms/product-sections/ProductSpecs';
import type { Product } from '@/types/products';

type Translate = (key: string) => string;
type SpecRow = { label: string; value: string };

// The supplier page lists some fields we must never show: price, stock and delivery.
// The raw copy in specifications.general is filtered with this, so none of them can leak.
const FORBIDDEN_KEY = /price|preis|prijs|stock|lager|deliver|liefer|availab|verfügbar/i;
const MAX_VALUE_LENGTH = 160;

/**
 * Builds the spec blocks of a Ter Hürne product page.
 * Fixed blocks use our translated labels. The last block lists the remaining supplier fields as they are
 * (English labels for now).
 */
export function buildSpecCategories(
    product: Product,
    t: Translate,
    moreDetailsKey = 'moreDetails'
): SpecCategory[] {
    const specs = product.specifications;
    const categories: SpecCategory[] = [];
    const used = new Set<string>();

    const mm = t('units.mm');
    const dim = specs?.dimensions ?? product.dimensions;
    const dimensionRows: SpecRow[] = [];
    if (dim?.length) dimensionRows.push({ label: t('length'), value: `${dim.length} ${mm}` });
    if (dim?.width) dimensionRows.push({ label: t('width'), value: `${dim.width} ${mm}` });
    if (dim?.thickness) dimensionRows.push({ label: t('thickness'), value: `${dim.thickness} ${mm}` });
    if (dimensionRows.length) categories.push({ titleKey: 'dimensions', specs: dimensionRows });

    const installRows: SpecRow[] = [];
    if (specs?.installation?.clickSystem) {
        installRows.push({ label: t('clickSystem'), value: String(specs.installation.clickSystem) });
        used.add('Connection');
    }
    if (specs?.installation?.vGroove) {
        installRows.push({ label: t('vGroove'), value: String(specs.installation.vGroove) });
        used.add('Bevel_Groove');
    }
    if (specs?.installation?.coveragePerPack) {
        installRows.push({ label: t('coveragePerPack'), value: String(specs.installation.coveragePerPack) });
    }
    if (installRows.length) categories.push({ titleKey: 'technicalSpecifications', specs: installRows });

    const perf = specs?.performance;
    const cert = specs?.certifications;
    const performanceRows: SpecRow[] = [];
    if (perf?.waterResistanceCode) {
        performanceRows.push({
            label: t('waterResistance'),
            value: t(`specValues.performance.waterResistance.${perf.waterResistanceCode}`),
        });
    }
    if (perf?.underfloorHeatingCode) {
        performanceRows.push({
            label: t('underfloorHeating'),
            value: t(`specValues.performance.underfloorHeating.${perf.underfloorHeatingCode}`),
        });
        used.add('suitable for underfloor heating');
    }
    if (specs?.usageClass) {
        performanceRows.push({ label: t('usageClass'), value: String(specs.usageClass) });
        used.add('usage class');
    }
    if (specs?.wearLayerMm) {
        performanceRows.push({ label: t('wearLayer'), value: `${specs.wearLayerMm} ${mm}` });
        used.add('Wear layer approx. (mm)');
    }
    const warranty = cert?.warranty;
    if (warranty && typeof warranty === 'object' && (warranty.residential || warranty.commercial)) {
        const parts = [
            warranty.residential ? `${warranty.residential} (${t('residential')})` : '',
            warranty.commercial ? `${warranty.commercial} (${t('commercial')})` : '',
        ].filter(Boolean);
        performanceRows.push({ label: t('warranty'), value: parts.join(', ') });
        used.add('Warranty (years)');
        used.add('Garantie gewerblich');
    }
    if (Array.isArray(cert?.environmental) && cert.environmental.length) {
        performanceRows.push({ label: t('certifications'), value: cert.environmental.join(', ') });
    }
    if (performanceRows.length) categories.push({ titleKey: 'performanceQuality', specs: performanceRows });

    const general = specs?.general;
    if (general) {
        const rows: SpecRow[] = Object.entries(general)
            .filter(([key, value]) => {
                if (used.has(key) || FORBIDDEN_KEY.test(key)) return false;
                if (typeof value !== 'string') return false;
                const v = value.trim();
                return v.length > 0 && v.length <= MAX_VALUE_LENGTH && !FORBIDDEN_KEY.test(v);
            })
            .map(([key, value]) => ({ label: key, value: String(value).trim() }));
        if (rows.length) categories.push({ titleKey: moreDetailsKey, specs: rows });
    }

    return categories;
}
