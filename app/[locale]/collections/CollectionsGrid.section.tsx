import { Stack, Grid } from '@mui/material';

import { getAllCollections } from '@/utils/products';
import { getProductsByCollection } from '@/lib/firebase/admin-products';
import { CollectionCard } from '@/components/organisms/cards/CollectionCard';
import { getCollectionCardImages } from '@/lib/utils/getCollectionCardImages';
import { CollectionHero } from '@/components/organisms/hero/CollectionHero';

interface CollectionsGridProps {
    title: string;
    subtitle?: string;
}

export async function CollectionsGrid({ title, subtitle }: CollectionsGridProps) {
    const collections = getAllCollections();

    // Counts and card images both come from Firestore; resolve them before rendering.
    const cards = await Promise.all(
        collections.map(async (collection) => {
            const productCount = (await getProductsByCollection(collection.id)).length;
            const images = collection.cardImages
                ? await getCollectionCardImages(collection.id, collection.cardImages.main, collection.cardImages.hover)
                : null;
            return { collection, productCount, images };
        }),
    );

    return (
        <Stack spacing={6}
            bgcolor={{ xs: 'grey.100', md: 'grey.100' }}
            mx={0}
            px={{ xs: 0, md: 6 }}
            pb={{ xs: 8, md: 12 }}
            pt={{ xs: 6, md: 12 }}
        >
            <CollectionHero
                title={title}
                subtitle={subtitle}
                pb={{ xs: 2, md: 8 }}
            />

            <Grid container spacing={{ xs: 3, md: 4 }}>
                {cards.map(({ collection, productCount, images }) => (
                    <Grid size={{ xs: 12, lg: 6 }} key={collection.id}>
                        <CollectionCard
                            collectionId={collection.id}
                            nameKey={collection.nameKey}
                            descriptionKey={collection.descriptionKey}
                            mainImage={images?.mainImage}
                            hoverImage={images?.hoverImage}
                            productCount={productCount}
                        />
                    </Grid>
                ))}
            </Grid>
        </Stack>
    );
}
