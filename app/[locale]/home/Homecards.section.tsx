import 'server-only'
import { CollectionCardsGrid } from '@/components/organisms/grids/CollectionCardsGrid'

// The home page shows the same category cards as /collections: one list, no second copy of texts to keep in sync.
const HomecardsSection = async () => <CollectionCardsGrid />

export default HomecardsSection
