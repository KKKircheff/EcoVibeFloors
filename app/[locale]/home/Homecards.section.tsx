import 'server-only'
import { Stack } from '@mui/material'
import { getTranslations } from 'next-intl/server'
import { ImageTextGrid } from '@/components/organisms/grids/ImageTextGrid'
import { getProductsByCollection } from '@/lib/firebase/admin-products'
import { groupShowcasePhotos } from '@/lib/products/showcase'
import { getStorageUrl } from '@/lib/utils/getStorageUrl'

type Images = { large: string; small1: string; small2: string }

interface GroupConfig {
    key: string
    collection: string
    learnMoreRoute: string
    viewRoute: string
    // Local photos for parquet and Hywood. Without it, photos come from Storage (Ter Hürne groups).
    localImages?: Images
}

// Ter Hürne photos only go in blocks that link to Ter Hürne products (partner agreement),
// so parquet (DIG + Ter Hürne) keeps its own local photos.
const GROUPS: GroupConfig[] = [
    {
        key: 'premiumOak',
        collection: 'parquet',
        learnMoreRoute: '/parquet/what-is-oak-flooring',
        viewRoute: '/parquet',
        localImages: { large: 'no-large.jpg', small1: 'no-small1.jpg', small2: 'no-small2.jpg' },
    },
    {
        key: 'hybridWood',
        collection: 'hybrid-wood',
        learnMoreRoute: '/hybrid-wood/what-is-hybrid-wood',
        viewRoute: '/hybrid-wood',
        localImages: { large: 'hw-3.jpg', small1: 'hw-2.jpg', small2: 'hw-1.jpg' },
    },
    { key: 'spc', collection: 'spc', learnMoreRoute: '/spc#info', viewRoute: '/spc' },
    { key: 'lvt', collection: 'lvt', learnMoreRoute: '/lvt#info', viewRoute: '/lvt' },
    { key: 'dureco', collection: 'dureco', learnMoreRoute: '/dureco#info', viewRoute: '/dureco' },
    { key: 'wallPanels', collection: 'wall-panels', learnMoreRoute: '/wall-panels#info', viewRoute: '/wall-panels' },
    { key: 'roomDivider', collection: 'room-divider', learnMoreRoute: '/room-divider#info', viewRoute: '/room-divider' },
]

// Returns the photos for one group, or null when the group has no public product (no block).
// Never throws: one broken group must not break the home page.
async function resolveImages(group: GroupConfig): Promise<Images | null> {
    try {
        // Drafts are filtered out upstream, so a draft-only group has no products here.
        const products = await getProductsByCollection(group.collection)
        if (products.length === 0) return null
        if (group.localImages) return group.localImages

        const photos = groupShowcasePhotos(products)
        if (!photos) return null
        const url = ({ product, name }: typeof photos.large) =>
            getStorageUrl(product.collection, product.pattern, product.sku, name).full
        return { large: url(photos.large), small1: url(photos.small1), small2: url(photos.small2) }
    } catch (error) {
        console.error(`Home block failed for ${group.collection}, skipping:`, error)
        return null
    }
}

const HomecardsSection = async () => {
    const t = await getTranslations('home.cards')

    const resolved = await Promise.all(
        GROUPS.map(async (group) => ({ group, images: await resolveImages(group) }))
    )
    const blocks = resolved.flatMap(({ group, images }) => (images ? [{ group, images }] : []))

    return (
        <Stack spacing={{ xs: 6, md: 18 }}>
            {blocks.map(({ group, images }, index) => (
                <ImageTextGrid
                    key={group.key}
                    title={t(`${group.key}.title`)}
                    text={t(`${group.key}.text`)}
                    images={images}
                    button1={{ text: t('learnMore'), route: group.learnMoreRoute }}
                    button2={{ text: t('viewCollection'), route: group.viewRoute }}
                    // Zig-zag follows the blocks that are really shown, so a hidden group leaves no gap.
                    mirror={index % 2 === 0}
                />
            ))}
        </Stack>
    )
}

export default HomecardsSection
