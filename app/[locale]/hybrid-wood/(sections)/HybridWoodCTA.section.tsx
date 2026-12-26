import 'server-only';
import { Stack, Container } from '@mui/material';
import { getTranslations } from 'next-intl/server';
import { BlogTitle } from '@/components/atoms/typography/BlogTitle';
import { BlogContent } from '@/components/atoms/typography/BlogContent';
import { HeroButton } from '@/components/atoms/buttons/HeroButton';

export async function HybridWoodCTA() {
    const t = await getTranslations('whatIsHybridWood.conclusion');
    const tButtons = await getTranslations('buttons');

    return (
        <Container maxWidth="xl">
            <Stack spacing={6} textAlign="center" alignItems="center">
                <BlogTitle color="primary.contrastText">
                    {t('title')}
                </BlogTitle>
                <BlogContent color="primary.contrastText" maxWidth={'1250px'}>
                    {t('content')}
                </BlogContent>
                <BlogContent color="primary.contrastText" fontWeight={500}>
                    {t('cta')}
                </BlogContent>
                <HeroButton actionType='navigate' target='/contact' buttonVariant='outlined' sx={{ width: { xs: '100%', sm: 'auto' } }}>
                    {tButtons('contactUs')}
                </HeroButton>
            </Stack>
        </Container >
    );
}
