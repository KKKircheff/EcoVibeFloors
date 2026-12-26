
'use client';

import { ListItem, Typography, Stack, Box, IconButton, ClickAwayListener } from '@mui/material';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { Messages } from '@/global';
import { NavRoute, isNavRouteActive } from '@/i18n/routing';
import { navbarHeight } from '@/lib/styles/navbarHeight';
import { priceCardShadow } from '@/lib/styles/shadows';
import React, { useRef, useEffect, useId } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

type ItemProps = {
    route: NavRoute,
    setIsDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>,
    isScrolled?: boolean,
    openSubmenu: string | null,
    setOpenSubmenu: React.Dispatch<React.SetStateAction<string | null>>
}

// A mouse user who aims for the arrow opens the list by hover first; the click right after must not close it.
const HOVER_CLICK_GRACE_MS = 300;

const focusStyle = (outlineOffset: number) => ({
    '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset },
});

const ListMenuItem = ({ route, setIsDrawerOpen, isScrolled = true, openSubmenu, setOpenSubmenu }: ItemProps) => {

    const t = useTranslations("navigation");
    const pathname = usePathname();
    const listId = useId();
    const open = openSubmenu === route.path;
    const itemRef = useRef<HTMLLIElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const hoverOpenedAt = useRef(0);
    const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const hasSubmenu = Boolean(route.submenu?.length);
    const isActive = isNavRouteActive(route, pathname);
    const label = (name: string) => t(`${name.replace(/\s/g, '_')}` as keyof Messages['navigation']);

    const cancelClose = () => {
        if (closeTimeoutRef.current) {
            clearTimeout(closeTimeoutRef.current);
            closeTimeoutRef.current = null;
        }
    };

    const closeList = () => {
        cancelClose();
        setOpenSubmenu((current) => (current === route.path ? null : current));
    };

    useEffect(() => cancelClose, []);

    useEffect(() => {
        if (!open) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key !== 'Escape') return;
            // Focus would be lost with the hidden rows, so it goes back to the button that opens them.
            if (itemRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
            setOpenSubmenu(null);
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [open, setOpenSubmenu]);

    // Hover is for the mouse only: a touch tap also fires pointer enter/leave and would fight with the click.
    const handlePointerEnter = (event: React.PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        cancelClose();
        if (!hasSubmenu) {
            setOpenSubmenu(null);
        } else if (!open) {
            hoverOpenedAt.current = performance.now();
            setOpenSubmenu(route.path);
        }
    };

    const handlePointerLeave = (event: React.PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        cancelClose();
        closeTimeoutRef.current = setTimeout(closeList, 100);
    };

    const handleToggle = (event: React.MouseEvent) => {
        cancelClose();
        // detail is 0 for Enter and Space.
        const justOpenedByHover = event.detail !== 0 && performance.now() - hoverOpenedAt.current < HOVER_CLICK_GRACE_MS;
        if (open && justOpenedByHover) return;
        setOpenSubmenu(open ? null : route.path);
    };

    const handleBlur = (event: React.FocusEvent) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeList();
    };

    const topLink = (
        <Box
            component={Link}
            href={route.path}
            aria-current={isActive ? 'page' : undefined}
            sx={{ display: 'block', textDecoration: 'none', ...focusStyle(2) }}
        >
            <Typography
                variant='subtitle2'
                color={isActive ? 'primary.600' : isScrolled ? 'text.primary' : 'white'}
                sx={{
                    '&:hover': {
                        color: isScrolled ? 'primary.700' : 'rgba(255, 255, 255, 0.8)'
                    },
                    transition: 'color 0.1s ease-in-out'
                }}
            >
                {label(route.name)}
            </Typography>
        </Box>
    );

    // The item is as high as the bar, so the list starts at the bar's edge with no gap for the mouse.
    const itemSx = { px: 0, pt: 0.3, pb: 0, height: navbarHeight, boxSizing: 'border-box' };

    if (!hasSubmenu) {
        return (
            <ListItem onClick={() => setIsDrawerOpen(false)} onPointerEnter={handlePointerEnter} sx={itemSx}>
                {topLink}
            </ListItem>
        );
    }

    return (
        <ClickAwayListener onClickAway={() => { if (open) closeList(); }}>
            <ListItem
                ref={itemRef}
                sx={{ ...itemSx, position: 'relative' }}
                onPointerEnter={handlePointerEnter}
                onPointerLeave={handlePointerLeave}
                onBlur={handleBlur}
            >
                <Stack direction={'row'} alignItems='center'>
                    {topLink}
                    <IconButton
                        ref={buttonRef}
                        onClick={handleToggle}
                        disableRipple
                        aria-expanded={open}
                        aria-controls={listId}
                        aria-label={t('collectionsList')}
                        // Big touch target; the negative margins keep the icon where it was.
                        sx={{ width: 34, height: 44, p: 0, ml: '-5px', mr: '-9px', my: -1, borderRadius: 0, ...focusStyle(-2) }}
                    >
                        <ExpandMoreIcon
                            sx={{
                                mt: 0.5,
                                fontSize: 16,
                                color: isActive ? 'primary.600' : isScrolled ? 'text.primary' : 'white',
                                transform: open ? 'rotate(180deg)' : 'none',
                                transition: 'transform 0.1s ease-in-out'
                            }}
                        />
                    </IconButton>
                </Stack>
                <Box
                    component="ul"
                    id={listId}
                    sx={{
                        display: open ? 'block' : 'none',
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        m: 0,
                        px: 0,
                        py: 1,
                        listStyle: 'none',
                        backgroundColor: '#FFF',
                        minWidth: 300,
                        width: 'max-content',
                        border: '1px solid',
                        borderColor: 'divider',
                        boxShadow: priceCardShadow,
                        zIndex: 1000,
                    }}
                >
                    {route.submenu?.map((submenuItem) => {
                        const isCurrent = isNavRouteActive(submenuItem, pathname);
                        return (
                            <li key={submenuItem.path}>
                                <Box
                                    component={Link}
                                    href={submenuItem.path}
                                    onClick={() => { closeList(); setIsDrawerOpen(false); }}
                                    aria-current={isCurrent ? 'page' : undefined}
                                    sx={{
                                        display: 'block',
                                        px: 3,
                                        py: 1,
                                        textDecoration: 'none',
                                        '&:hover': { backgroundColor: 'primary.100' },
                                        '&:hover .nav-row-name': { color: 'primary.700' },
                                        ...focusStyle(-2),
                                    }}
                                >
                                    <Typography
                                        className="nav-row-name"
                                        variant='body1'
                                        color={isCurrent ? 'primary.600' : 'text.primary'}
                                    >
                                        {label(submenuItem.name)}
                                    </Typography>
                                    {submenuItem.descriptionKey && (
                                        <Typography variant='body2' color='info.400'>
                                            {t(submenuItem.descriptionKey)}
                                        </Typography>
                                    )}
                                </Box>
                            </li>
                        );
                    })}
                </Box>
            </ListItem>
        </ClickAwayListener>
    );
}

export default ListMenuItem
