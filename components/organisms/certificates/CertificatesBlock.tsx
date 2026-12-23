import 'server-only';
import { Stack, Typography } from '@mui/material';
import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation';
import { PhoneSlider } from '@/components/atoms/layout/PhoneSlider';
import { BlogTitle } from '@/components/atoms/typography/BlogTitle';
import { CERT_BLOCK_ID } from '@/components/atoms/typography/CertLinkedText';
import { certificateIcon } from '@/components/organisms/certificates/certificateIcons';
import { navbarHeight } from '@/lib/styles/navbarHeight';
import type { CertificateId, TechnologyId } from '@/lib/products/certificates';

// The navbar is fixed, so a scrolled-to item needs room above it.
export const certScrollMargin = {
    xs: `calc(${navbarHeight.xs} + 16px)`,
    md: `calc(${navbarHeight.md} + 16px)`,
};

interface VisibleIds {
    certIds: CertificateId[];
    techIds: TechnologyId[];
}

/**
 * Keeps only ids that have copy in messages (deploy guard: no copy, no item).
 * Pages pass the same list to CertLinkedText, so a link never points to a missing item.
 */
export async function visibleCertIds(certs: CertificateId[], techs: TechnologyId[]): Promise<VisibleIds> {
    const t = await getTranslations();
    return {
        certIds: certs.filter((id) => t.has(`certificates.${id}.name`)),
        techIds: techs.filter((id) => t.has(`technologies.${id}.name`)),
    };
}

interface CertificatesBlockProps {
    certificateIds: CertificateId[];
    technologyIds: TechnologyId[];
}

/** Small block under the product info: this product's certificates and technologies only. */
export async function CertificatesBlock({ certificateIds, technologyIds }: CertificatesBlockProps) {
    const { certIds, techIds } = await visibleCertIds(certificateIds, technologyIds);
    if (certIds.length === 0 && techIds.length === 0) return null;

    const t = await getTranslations();

    const renderGroup = (label: string, namespace: 'certificates' | 'technologies', ids: string[]) =>
        ids.length > 0 && (
            <Stack spacing={2}>
                <Typography variant="h6" fontWeight={500} component="h3">
                    {label}
                </Typography>
                <PhoneSlider
                    ariaLabel={label}
                    columns={{ md: 3 }}
                    gap={{ xs: 3, md: 3 }}
                    items={ids.map((id) => ({
                        key: id,
                        node: (
                            <Stack direction="row" spacing={2}>
                                <Typography component="div" color="primary.500" sx={{ flexShrink: 0 }}>
                                    {certificateIcon(id, 40)}
                                </Typography>
                                <Stack spacing={0.5}>
                                    <Typography variant="subtitle1" fontWeight={600} component="h4">
                                        {t(`${namespace}.${id}.name`)}
                                    </Typography>
                                    {t.has(`${namespace}.${id}.short`) && (
                                        <Typography variant="body2" color="info.400">
                                            {t(`${namespace}.${id}.short`)}
                                        </Typography>
                                    )}
                                    <Link href="/certificates" style={{ textDecoration: 'none' }}>
                                        <Typography variant="body2" color="primary" sx={{ '&:hover': { textDecoration: 'underline' } }}>
                                            {t('certificatesBlock.learnMore')}
                                        </Typography>
                                    </Link>
                                </Stack>
                            </Stack>
                        ),
                    }))}
                />
            </Stack>
        );

    // Links in the product text scroll here, to the section title, so the visitor always sees the whole block.
    return (
        <Stack id={CERT_BLOCK_ID} spacing={4} sx={{ scrollMarginTop: certScrollMargin }}>
            <BlogTitle component="h2">{t('certificatesBlock.title')}</BlogTitle>
            {renderGroup(t('certificatesBlock.certificates'), 'certificates', certIds)}
            {renderGroup(t('certificatesBlock.technologies'), 'technologies', techIds)}
        </Stack>
    );
}
