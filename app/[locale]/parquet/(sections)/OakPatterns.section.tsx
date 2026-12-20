import 'server-only';
import { getTranslations } from 'next-intl/server';
import { getStyleCardImages } from '@/lib/utils/getStyleCardImages';
import { ProductCollectionGrid } from '@/components/organisms/grids/ProductCollectionGrid';

export async function OakPatterns() {
    const t = await getTranslations('oak.patterns');

    // Get images from product data by SKU
    const plankImages = await getStyleCardImages('parquet', 'DIG-A0002269', 1, 5);
    const herringboneImages = await getStyleCardImages('parquet', 'DIG-A0002129', 1, 3);
    const chevronImages = await getStyleCardImages('parquet', 'DIG-A0002143', 0, 1);

    const stylesConfig = [
        {
            title: t('plank.title'),
            dimensions: t('plank.dimensions'),
            description: t('plank.description'),
            mainImage: plankImages.mainImage,
            hoverImage: plankImages.hoverImage,
            imageAlt: t('plank.title'),
            navigationUrl: '/parquet/plank'
        },
        {
            title: t('herringbone.title'),
            dimensions: t('herringbone.dimensions'),
            description: t('herringbone.description'),
            mainImage: herringboneImages.mainImage,
            hoverImage: herringboneImages.hoverImage,
            imageAlt: t('herringbone.title'),
            navigationUrl: '/parquet/herringbone'
        },
        {
            title: t('chevron.title'),
            dimensions: t('chevron.dimensions'),
            description: t('chevron.description'),
            mainImage: chevronImages.mainImage,
            hoverImage: chevronImages.hoverImage,
            imageAlt: t('chevron.title'),
            navigationUrl: '/parquet/chevron'
        }
    ];

    return (
        <ProductCollectionGrid
            title={t('title')}
            styles={stylesConfig}
        />
    );
}
