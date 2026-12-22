import 'server-only';
import { getTranslations } from 'next-intl/server';
import { Stack, Typography, Box } from '@mui/material';
import type { Messages } from '@/global';
import { FaqAccordionGrid } from '@/components/organisms/faq/FaqAccordionGrid';

export async function HomeFAQ() {
    const t = await getTranslations('home.faq');

    // FAQ questions configuration
    const faqKeys: (keyof Messages['home']['faq']['questions'])[] = [
        'dutchGermanQuality',
        'hybridVsOakParquet',
        'woodInKitchenBathroom',
        'differenceSpcLvt',
        'underfloorHeatingCompatibility',
        'solidVsEngineered',
        'installationDifficulty',
        'safetyCertifications',
        'warrantyMeaning',
        'deliveryTerms'
    ];

    const items = faqKeys.map((key) => ({
        question: t(`questions.${key}.question`),
        answer: t(`questions.${key}.answer`)
    }));

    return (
        <Stack
            component="section"
            spacing={{ xs: 4, md: 6 }}
            sx={{
                mx: 'auto',
                width: '100%'
            }}
        >
            {/* Section Header */}
            <Box mb={{ xs: 2, md: 4 }}>
                <Typography
                    variant="h2"
                    component="h2"
                    gutterBottom
                    sx={{
                        fontSize: { xs: '1.75rem', md: '2.25rem' },
                        fontWeight: 500,
                        color: 'text.primary',
                        mb: 2
                    }}
                >
                    {t('sectionTitle')}
                </Typography>
                <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{
                        fontSize: { xs: '0.938rem', md: '1rem' },
                        maxWidth: '900px',
                        lineHeight: 1.6
                    }}
                >
                    {t('sectionSubtitle')}
                </Typography>
            </Box>

            <FaqAccordionGrid items={items} />
        </Stack>
    );
}
