import type { StaticImageData } from 'next/image';
import type { CertOrTechId } from '@/lib/products/certificates';
import { logoFiles, renderFiles } from '@/components/organisms/certificates/thMedia';

/**
 * One place for the picture of each certificate or technology (like certificateIcons.tsx for icons).
 * Only real Ter Hürne media (logos, layer renders). An id with no entry keeps its line icon.
 * `logoKey` doubles as the alt-text key in messages (`certificatesPage.logos.<logoKey>`).
 */
export interface CertificateMedia {
    logoKey?: keyof typeof logoFiles;
    logo?: StaticImageData;
    render?: StaticImageData;
}

const MEDIA: Partial<Record<CertOrTechId, { logo?: keyof typeof logoFiles; render?: keyof typeof renderFiles }>> = {
    'voc-a-plus': { logo: 'emission-a-plus' },
    pefc: { logo: 'pefc' },
    epd: { logo: 'epd-ibu' },
    'blue-angel': { logo: 'blue-angel-uz176' },
    fsc: { logo: 'fsc' },
    'nature-protec-evo': { logo: 'hywood-badge-evo-protec', render: 'parquet' },
    'nature-protec-olio': { logo: 'hywood-badge-olio-protec', render: 'parquet' },
    'multisense-protec': { render: 'avataraPerform' },
    'corundum-surface': { render: 'durecoStrong' },
    'wood-powder': { logo: 'hywood-badge-wood-powder' },
    'aqua-seal': { logo: 'hywood-badge-aqua-seal' },
    talcusan: { logo: 'talcusan' },
    // Founder 2026-12-22: the joints group shows our primary line icons only, no badge.
};

export function certificateMedia(id: CertOrTechId): CertificateMedia {
    const entry = MEDIA[id];
    if (!entry) return {};
    return {
        logoKey: entry.logo,
        logo: entry.logo ? logoFiles[entry.logo] : undefined,
        render: entry.render ? renderFiles[entry.render] : undefined,
    };
}
