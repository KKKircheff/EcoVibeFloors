'use client'
import { Box, Drawer, List, Stack, Typography, IconButton, Badge } from '@mui/material';
import MobileListMenuItem from '@/components/molecules/nav/MobileNavItem';
import { NavRoute, Locale } from '@/i18n/routing';
import { borderRadius } from '@/lib/styles/borderRadius';
import React, { useEffect } from 'react';
import BurgerButton from '@/components/molecules/nav/BurgerButton';
import { layoutPaddings as _layoutPaddings } from '@/lib/styles/layoutPaddings';
import { LanguageSelector } from '@/components/molecules/nav/LanguageSelector';
import { caveat } from '@/lib/styles/theme';
import { useSampleBasket } from '@/lib/contexts/SampleBasketContext';
import { useRouter } from '@/i18n/navigation';
import { palette } from '@/lib/styles/pallete';
import { PiBag } from 'react-icons/pi';
import { AuthMenu } from '@/components/molecules/nav/AuthMenu';
import { useAuth } from '@/hooks';
import { isAdminEmail } from '@/lib/admin-config';
import { useTranslations } from 'next-intl';

type Props = {
    routes: NavRoute[],
    isDrawerOpen: boolean,
    setIsDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>,
    bgColor: string,
    locale: Locale,
}

const SideDrawer = ({
    routes,
    isDrawerOpen,
    setIsDrawerOpen,
    bgColor,
    locale,
}: Props) => {

    const { itemCount } = useSampleBasket();
    const tNav = useTranslations('navigation');
    const router = useRouter();
    const { user } = useAuth();
    const showAdminLink = isAdminEmail(user?.email);
    // Fixed start value: server and first browser render must match. The effect below sets the real height on mount.
    const [viewportHeight, setViewportHeight] = React.useState(800);

    const navigateToBasket = () => {
        setIsDrawerOpen(false);
        router.push('/sample-basket');
    };

    React.useEffect(() => {
        if (typeof window === 'undefined') return;

        const updateHeight = () => setViewportHeight(window.innerHeight);
        updateHeight();
        window.addEventListener('resize', updateHeight);
        return () => window.removeEventListener('resize', updateHeight);
    }, []);

    // Disable background scroll when drawer is open
    useEffect(() => {
        if (isDrawerOpen) {
            const originalBodyOverflow = document.body.style.overflow;
            const originalHtmlOverflow = document.documentElement.style.overflow;

            document.body.style.overflow = 'hidden';
            document.documentElement.style.overflow = 'hidden';

            return () => {
                // Restore original values
                document.body.style.overflow = originalBodyOverflow;
                document.documentElement.style.overflow = originalHtmlOverflow;
            };
        }
    }, [isDrawerOpen]);
    const handleDrawerClose = () => {
        setTimeout(() => {
            setIsDrawerOpen(false);
        }, 150);
    };

    return (
        <Drawer
            variant="temporary"
            open={isDrawerOpen}
            onClose={handleDrawerClose}
            slotProps={{
                paper: {
                    sx: {
                        width: '100%',
                        backgroundColor: 'transparent',
                        boxShadow: 'none',
                        height: `${viewportHeight}px`,
                        overflowY: 'auto',
                    },
                },
                transition: {
                    timeout: 300,
                },
            }}
        >
            <Stack
                direction="column"
                overflow="hidden"
                boxSizing="border-box"
                // Fills the paper minus the margins, so the sheet never passes the screen bottom.
                flex={1}
                minHeight={0}
                m={2}
                px={3}
                pr={1.5}
                py={2}
                borderRadius={borderRadius.lg}
                bgcolor={bgColor}
                sx={{
                    backdropFilter: 'blur(5px)',
                    transition: 'all .3s ease-in-out',
                }}
            >
                <Stack direction="row" justifyContent="space-between" alignItems="center" pb={3} flexShrink={0}>
                    <Typography
                        component="label"
                        htmlFor="close-icon"
                        variant="h2"
                        fontWeight="500"
                        color="primary.500"
                        fontFamily={caveat.style.fontFamily}
                    >
                        EcoVibeFloors
                    </Typography>
                    <BurgerButton
                        isDrawerOpen={isDrawerOpen}
                        setIsDrawerOpen={setIsDrawerOpen}
                    />
                </Stack>
                <Stack direction="row" alignItems="center" justifyContent='space-between' spacing={1} pr={0.5} flexShrink={0}>
                    <LanguageSelector locale={locale} />
                    <AuthMenu isScrolled={true} onNavigate={handleDrawerClose} />
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <IconButton
                            onClick={navigateToBasket}
                            aria-label={tNav('requestList')}
                        >
                            <Badge badgeContent={itemCount} color="primary">
                                <PiBag
                                    style={{
                                        color: palette.info[500],
                                        transition: 'color 0.3s ease-in-out',
                                    }}
                                />
                            </Badge>
                        </IconButton>
                    </Stack>
                </Stack>

                <Box component="nav" sx={{ flex: 1, minHeight: 0, overflowY: 'auto', pt: 1 }}>
                    <List disablePadding>
                        {routes
                            .filter(route => route.visible)
                            .map((route) => (
                                <MobileListMenuItem
                                    key={route.path}
                                    route={route}
                                    setIsDrawerOpen={setIsDrawerOpen}
                                />
                            ))
                        }
                        {showAdminLink && (
                            <MobileListMenuItem
                                route={{ name: 'admin', path: '/admin', icon: '', visible: true }}
                                setIsDrawerOpen={setIsDrawerOpen}
                            />
                        )}
                    </List>
                </Box>

            </Stack>
        </Drawer>
    );
};

export default SideDrawer;