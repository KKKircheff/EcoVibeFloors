import 'server-only';
import { Divider, Stack } from '@mui/material';

import { ArticleHeader } from '@/components/organisms/article/ArticleHeader';
import { AuthorByline } from '@/components/molecules/blog/AuthorByline';

import type { BlogCategory } from '@/lib/types/blog';
import type { Author } from '@/lib/authors/authors';

interface BlogPostHeaderProps {
    title: string;
    subtitle: string;
    category: BlogCategory;
    date: string;
    readingTime: number;
    locale: string;
    author: Author;
}

export function BlogPostHeader({ title, subtitle, date, locale, author }: BlogPostHeaderProps) {
    const breadcrumbItems = [
        { label: locale === 'bg' ? 'Начало' : 'Home', href: '/' },
        { label: locale === 'bg' ? 'Блог' : 'Blog', href: '/blog' },
        { label: title },
    ];

    return (
        <ArticleHeader breadcrumbItems={breadcrumbItems} title={title} subtitle={subtitle}>
            <Divider />
            <Stack py={2}>
                <AuthorByline author={author} locale={locale} compact date={date} />
            </Stack>
            <Divider />
        </ArticleHeader>
    );
}
