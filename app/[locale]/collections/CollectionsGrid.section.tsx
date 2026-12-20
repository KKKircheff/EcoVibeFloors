import { Stack } from '@mui/material';

import { CollectionCardsGrid } from '@/components/organisms/grids/CollectionCardsGrid';
import { CollectionHero } from '@/components/organisms/hero/CollectionHero';

interface CollectionsGridProps {
    title: string;
    subtitle?: string;
}

export async function CollectionsGrid({ title, subtitle }: CollectionsGridProps) {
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

            <CollectionCardsGrid />
        </Stack>
    );
}
