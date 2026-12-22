import 'server-only';
import { Grid } from '@mui/material';
import { getTranslations } from 'next-intl/server';
import { FeatureIconCard } from '@/components/organisms/cards/FeatureIconCard';
// Same icon set and line weight as the category info sections (one source: categoryIcons.tsx).
import { categoryIcon } from '@/components/organisms/category-info/categoryIcons';

export async function HybridWoodFeatures() {
    const t = await getTranslations('hybridWood');

    const featuresConfig = [
        {
            icon: categoryIcon('layers'),
            titleKey: 'features.revolutionaryTech.title',
            descriptionKey: 'features.revolutionaryTech.description',
            iconColor: 'primary' as const
        },
        {
            icon: categoryIcon('water24'),
            titleKey: 'features.waterResistance.title',
            descriptionKey: 'features.waterResistance.description',
            iconColor: 'primary' as const
        },
        {
            icon: categoryIcon('scratch'),
            titleKey: 'features.scratchResistance.title',
            descriptionKey: 'features.scratchResistance.description',
            iconColor: 'primary' as const
        },
        {
            icon: categoryIcon('warranty'),
            titleKey: 'features.warranty.title',
            descriptionKey: 'features.warranty.description',
            iconColor: 'primary' as const
        },
        {
            icon: categoryIcon('heating'),
            titleKey: 'features.underfloorHeating.title',
            descriptionKey: 'features.underfloorHeating.description',
            iconColor: 'primary' as const
        },
        {
            icon: categoryIcon('eco'),
            titleKey: 'features.ecoFriendly.title',
            descriptionKey: 'features.ecoFriendly.description',
            iconColor: 'primary' as const
        }
    ];

    return (
        <Grid container spacing={{ xs: 6, md: 4 }}>
            {featuresConfig.map((feature, index) => (
                <Grid key={index} size={{ xs: 12, md: 6, lg: 4 }}>
                    <FeatureIconCard
                        icon={feature.icon}
                        title={t(feature.titleKey)}
                        description={t(feature.descriptionKey)}
                        iconColor={feature.iconColor}
                    />
                </Grid>
            ))}
        </Grid>
    );
}