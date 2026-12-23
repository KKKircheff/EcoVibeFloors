import 'server-only';
import type { ReactNode } from 'react';
import Image from 'next/image';
import { Box, Grid, Stack } from '@mui/material';
import { getTranslations } from 'next-intl/server';

import PageLayoutContainer from '@/components/layout/PageLayoutContainer';
import { BlogTitle } from '@/components/atoms/typography/BlogTitle';
import { BlogContent } from '@/components/atoms/typography/BlogContent';
import { PhoneSlider } from '@/components/atoms/layout/PhoneSlider';
import { FeatureIconCard } from '@/components/organisms/cards/FeatureIconCard';
import { ProductSpecs } from '@/components/organisms/product-sections/ProductSpecs';
import { FaqAccordionGrid } from '@/components/organisms/faq/FaqAccordionGrid';
import { categoryIcon } from '@/components/organisms/category-info/categoryIcons';
import { navbarHeight } from '@/lib/styles/navbarHeight';
import type { FilterCategory } from '@/lib/products/filters';

interface CategoryInfoSectionsProps {
    category: FilterCategory;
    introImage?: string;
}

interface Feature { icon: string; title: string; description: string }
interface SpecRow { label: string; value: string }
interface SpecGroup { title: string; rows: SpecRow[] }
interface FaqMessage { q: string; a: string }

// Message shape is not guaranteed (copy is written by hand), so a wrong shape renders nothing, not a crash.
function asArray<T>(value: unknown): T[] {
    return Array.isArray(value) ? (value as T[]) : [];
}

const BANDS = ['background.paper', 'grey.50'] as const;

/**
 * Info bands under the pattern cards. Every part is optional: a part shows only when its key exists
 * in messages `categoryInfo.<category>`. No key, no band. This is the deploy guard: no placeholder ever shows.
 */
export async function CategoryInfoSections({ category, introImage }: CategoryInfoSectionsProps) {
    const tRoot = await getTranslations('categoryInfo');
    if (!tRoot.has(category)) return null;

    const t = await getTranslations(`categoryInfo.${category}`);
    const tSlider = await getTranslations('phoneSlider');
    const parts: ReactNode[] = [];

    if (t.has('intro.title')) {
        const paragraphs = t.has('intro.paragraphs') ? asArray<string>(t.raw('intro.paragraphs')) : [];
        parts.push(
            <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
                <Grid size={{ xs: 12, md: introImage ? 6 : 12 }}>
                    <Stack spacing={3}>
                        <BlogTitle component="h2">{t('intro.title')}</BlogTitle>
                        {paragraphs.map((text, i) => (
                            <BlogContent key={i}>{text}</BlogContent>
                        ))}
                    </Stack>
                </Grid>
                {introImage && (
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box position="relative" width="100%" borderRadius={2} overflow="hidden" sx={{ aspectRatio: '4 / 3' }}>
                            <Image
                                src={introImage}
                                alt={t('intro.title')}
                                fill
                                quality={90}
                                sizes="(min-width: 900px) 50vw, 100vw"
                                style={{ objectFit: 'cover' }}
                            />
                        </Box>
                    </Grid>
                )}
            </Grid>
        );
    }

    const features = t.has('features') ? asArray<Feature>(t.raw('features')) : [];
    if (features.length > 0) {
        parts.push(
            <PhoneSlider
                ariaLabel={tSlider('label')}
                columns={{ md: 2, lg: 3 }}
                gap={{ xs: 3, md: 4 }}
                items={features.map((f, i) => ({
                    key: String(i),
                    node: <FeatureIconCard icon={categoryIcon(f.icon)} title={f.title} description={f.description} iconColor="primary" />,
                }))}
            />
        );
    }

    const specGroups = t.has('specs') ? asArray<SpecGroup>(t.raw('specs')) : [];
    if (specGroups.length > 0) {
        parts.push(
            <ProductSpecs specCategories={specGroups.map((g) => ({ title: g.title, specs: asArray<SpecRow>(g.rows) }))} />
        );
    }

    const useCases = t.has('useCases.items') ? asArray<string>(t.raw('useCases.items')) : [];
    if (useCases.length > 0) {
        parts.push(
            <Stack spacing={4}>
                {t.has('useCases.title') && <BlogTitle component="h2">{t('useCases.title')}</BlogTitle>}
                <Stack spacing={2}>
                    {useCases.map((item, i) => (
                        <BlogContent key={i}>• {item}</BlogContent>
                    ))}
                </Stack>
            </Stack>
        );
    }

    const faqItems = (t.has('faq.items') ? asArray<FaqMessage>(t.raw('faq.items')) : []).map(({ q, a }) => ({
        question: q,
        answer: a,
    }));
    if (faqItems.length > 0) {
        parts.push(
            <Stack spacing={4}>
                {t.has('faq.title') && <BlogTitle component="h2">{t('faq.title')}</BlogTitle>}
                <FaqAccordionGrid items={faqItems} idPrefix={`faq-${category}`} />
            </Stack>
        );
    }

    return (
        <>
            {parts.map((part, i) => (
                <PageLayoutContainer
                    key={i}
                    // The first band is the "Learn more" target from the home page. The navbar is fixed, so leave room.
                    id={i === 0 ? 'info' : undefined}
                    sx={i === 0 ? { scrollMarginTop: { xs: `calc(${navbarHeight.xs} + 16px)`, md: `calc(${navbarHeight.md} + 16px)` } } : undefined}
                    bgcolor={BANDS[i % BANDS.length]}
                    py={{ xs: 6, md: 10 }}
                >
                    {part}
                </PageLayoutContainer>
            ))}
        </>
    );
}
