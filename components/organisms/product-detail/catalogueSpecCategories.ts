import type { SpecCategory } from '@/components/organisms/product-sections/ProductSpecs';
import type { Product } from '@/types/products';

type Translate = (key: string) => string;
type SpecRow = { label: string; value: string };

/**
 * Builds the spec blocks of a Ter Hürne product page.
 * Only fixed blocks with our translated labels. Raw supplier fields (specifications.general) are not shown.
 */
export function buildSpecCategories(product: Product, t: Translate, localize: (raw: string) => string): SpecCategory[] {
    const specs = product.specifications;
    const categories: SpecCategory[] = [];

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
    }
    if (specs?.installation?.vGroove) {
        installRows.push({ label: t('vGroove'), value: localize(String(specs.installation.vGroove)) });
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
    }
    if (specs?.usageClass) {
        performanceRows.push({ label: t('usageClass'), value: String(specs.usageClass) });
    }
    if (specs?.wearLayerMm) {
        performanceRows.push({ label: t('wearLayer'), value: `${specs.wearLayerMm} ${mm}` });
    }
    const warranty = cert?.warranty;
    if (warranty && typeof warranty === 'object' && (warranty.residential || warranty.commercial)) {
        const parts = [
            warranty.residential ? `${localize(String(warranty.residential))} (${t('residential')})` : '',
            warranty.commercial ? `${localize(String(warranty.commercial))} (${t('commercial')})` : '',
        ].filter(Boolean);
        performanceRows.push({ label: t('warranty'), value: parts.join(', ') });
    }
    if (Array.isArray(cert?.environmental) && cert.environmental.length) {
        performanceRows.push({ label: t('certifications'), value: cert.environmental.join(', ') });
    }
    if (performanceRows.length) categories.push({ titleKey: 'performanceQuality', specs: performanceRows });

    return categories;
}
