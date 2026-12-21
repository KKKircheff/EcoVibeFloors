import type { ReactNode } from 'react';
import { Stack, Typography } from '@mui/material';

import PageLayoutContainer from '@/components/layout/PageLayoutContainer';
import Breadcrumb from '@/components/molecules/breadcrumb/Breadcrumb';

interface ArticleHeaderProps {
    breadcrumbItems: { label: string; href?: string }[];
    title: string;
    subtitle: string;
    /** Meta strip under the title (for example the author line). */
    children?: ReactNode;
}

/** Top band of article-style pages: breadcrumb, centred title and intro. Shared by blog posts and /certificates. */
export function ArticleHeader({ breadcrumbItems, title, subtitle, children }: ArticleHeaderProps) {
    return (
        <PageLayoutContainer bgcolor="grey.50" py={{ xs: 4, lg: 3 }}>
            <Stack spacing={0}>
                <Breadcrumb items={breadcrumbItems} />
                <Stack alignItems="center">
                    <Typography
                        variant="h1"
                        fontWeight={600}
                        color="info.main"
                        pt={2}
                        pb={1.5}
                        textAlign="center"
                        maxWidth="72ch"
                    >
                        {title}
                    </Typography>

                    <Typography
                        variant="body1"
                        color="text.secondary"
                        pb={3}
                        textAlign="center"
                        sx={{ maxWidth: '100ch', lineHeight: 1.7 }}
                    >
                        {subtitle}
                    </Typography>
                </Stack>

                {children}
            </Stack>
        </PageLayoutContainer>
    );
}
