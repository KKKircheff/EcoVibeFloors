import 'server-only';
import { notFound } from 'next/navigation';
import { Stack } from '@mui/material';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

import { BlogPostCTA } from './(sections)/BlogPostCTA.section';
import { BlogJsonLd } from '@/components/atoms/seo/BlogJsonLd';
import { BlogPostHeader } from './(sections)/BlogPostHeader.section';
import { BlogSidebar } from './(sections)/BlogSidebar.section';
import { BlogArticleBody } from './(sections)/BlogArticleBody.section';
import { buildAlternates } from '@/lib/seo';
import { getAuthor } from '@/lib/authors/authors';
import { getBlogPostBySlug, getBlogStaticParams, getRelatedBlogPosts } from '@/lib/firebase/blog';
import { parseBlocks, extractTocBlock, extractPreH2Blocks } from '@/lib/markdown/parse-blocks';
import { getFirebaseStorageUrl } from '@/lib/utils/getStorageUrl';
import PageLayoutContainer from '@/components/layout/PageLayoutContainer';
import { ArticleSidebarLayout } from '@/components/layout/ArticleSidebarLayout';

export const dynamicParams = true;

interface BlogPostPageProps {
    params: Promise<{
        locale: string;
        slug: string;
    }>;
}

export async function generateStaticParams() {
    return getBlogStaticParams();
}

function toDate(value: unknown): Date {
    if (!value) return new Date();
    if (typeof value === 'object' && value !== null && 'toDate' in value) {
        return (value as { toDate: () => Date }).toDate();
    }
    if (value instanceof Date) return value;
    return new Date(value as string);
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
    const { locale, slug } = await params;
    const post = await getBlogPostBySlug(slug);
    if (!post) return {};
    const translation = post.translations[locale as 'bg' | 'en'];
    if (!translation) return {};
    return {
        title: `${translation.title} | EcoVibe Floors Blog`,
        description: translation.metaDescription,
        keywords: translation.tags.join(', '),
        alternates: buildAlternates(locale, `/blog/${slug}`),
    };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const { locale, slug } = await params;
    setRequestLocale(locale);

    const post = await getBlogPostBySlug(slug);
    if (!post) notFound();

    const translation = post.translations[locale as 'bg' | 'en'];
    if (!translation) notFound();

    const heroImageUrl = getFirebaseStorageUrl(post.heroImage);
    const datePublished = toDate(translation.datePublished || post.datePublished);
    const dateModified = toDate(post.dateModified);
    const author = getAuthor(post.author);

    const formattedDate = datePublished.toLocaleDateString(locale === 'bg' ? 'bg-BG' : 'en-GB', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    const allBlocks = parseBlocks(translation.contentMarkdown);
    const introBlocks = extractPreH2Blocks(allBlocks);
    const tocItems = extractTocBlock(allBlocks);

    const relatedPosts = post.relatedPostSlugs?.length
        ? await getRelatedBlogPosts(post.relatedPostSlugs, locale)
        : [];

    return (
        <Stack>
            <BlogJsonLd
                title={translation.title}
                description={translation.metaDescription}
                slug={slug}
                heroImageUrl={heroImageUrl}
                datePublished={datePublished}
                dateModified={dateModified}
                schemaType={post.schemaType}
                locale={locale}
                author={author}
                faq={translation.faq}
                sources={translation.sources}
            />

            <ArticleSidebarLayout
                header={
                    <BlogPostHeader
                        title={translation.title}
                        subtitle={translation.metaDescription}
                        category={post.category}
                        date={formattedDate}
                        readingTime={translation.readingTimeMinutes || 5}
                        locale={locale}
                        author={author}
                    />
                }
                main={
                    <BlogArticleBody
                        contentMarkdown={translation.contentMarkdown}
                        heroImageUrl={heroImageUrl}
                        alt={translation.heroImageAlt || translation.title}
                        tags={translation.tags}
                        formattedDate={formattedDate}
                        readingTimeMinutes={translation.readingTimeMinutes || 5}
                        category={post.category}
                        introBlocks={introBlocks}
                        sources={translation.sources}
                        locale={locale}
                    />
                }
                sidebar={
                    <BlogSidebar
                        category={post.category}
                        tocItems={tocItems}
                        relatedPosts={relatedPosts}
                        heroImageUrl={heroImageUrl}
                        locale={locale}
                    />
                }
            >
                <PageLayoutContainer bgcolor="primary.main" py={{ xs: 4, md: 8 }}>
                    <BlogPostCTA />
                </PageLayoutContainer>
            </ArticleSidebarLayout>
        </Stack>
    );
}
