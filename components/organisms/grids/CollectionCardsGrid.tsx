import 'server-only';
import { Grid } from '@mui/material';

import { getAllCollections } from '@/utils/products/getCollections';
import { getProductsByCollection } from '@/lib/firebase/admin-products';
import { getCategoryCardImages } from '@/lib/utils/getCollectionCardImages';
import { CollectionCard } from '@/components/organisms/cards/CollectionCard';

// One place for the category cards, so /collections and the home page always show the same range.
export async function CollectionCardsGrid() {
    const collections = getAllCollections();

    // Counts and card images both come from Firestore; resolve them before rendering.
    const cards = await Promise.all(
        collections.map(async (collection) => {
            const productCount = (await getProductsByCollection(collection.id)).length;
            const images = await getCategoryCardImages(collection);
            return { collection, productCount, images };
        }),
    );

    return (
        <Grid container spacing={{ xs: 3, md: 4 }}>
            {cards.map(({ collection, productCount, images }) => (
                <Grid size={{ xs: 12, lg: 6 }} key={collection.id}>
                    <CollectionCard
                        collectionId={collection.id}
                        nameKey={collection.nameKey}
                        descriptionKey={collection.descriptionKey}
                        mainImage={images?.mainImage}
                        hoverImage={images?.hoverImage}
                        // A category with no public product yet shows no "0 products" line.
                        productCount={productCount > 0 ? productCount : undefined}
                    />
                </Grid>
            ))}
        </Grid>
    );
}
