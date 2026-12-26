'use client';

import { ListItem, Typography, Collapse, List, Box, ButtonBase } from '@mui/material';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { Messages } from '@/global';
import { NavRoute, isNavRouteActive } from '@/i18n/routing';
import React, { useId, useState } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';

type ItemProps = {
    route: NavRoute,
    setIsDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>,
}

// The outline is drawn inside the row, so the scrolling list does not cut it.
const rowSx = {
    display: 'flex',
    width: '100%',
    minHeight: 44,
    alignItems: 'center',
    textDecoration: 'none',
    textAlign: 'left',
    '&:hover .nav-row-name': { color: 'primary.700' },
    '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: -2 },
};

const nameSx = { fontWeight: 400, transition: 'color 0.3s ease-in-out' };

const MobileListMenuItem = ({ route, setIsDrawerOpen }: ItemProps) => {

    const t = useTranslations("navigation");
    const pathname = usePathname();
    const listId = useId();
    const isActive = isNavRouteActive(route, pathname);
    // The drawer mounts its rows at each opening, so the start value follows the current page.
    const [expanded, setExpanded] = useState(isActive);

    const handleClick = () => {
        setIsDrawerOpen(false);
    }

    const label = (name: string) => t(`${name.replace(/\s/g, '_')}` as keyof Messages['navigation']);

    if (route.submenu?.length) {
        return (
            <ListItem disablePadding sx={{ display: 'block' }}>
                <ButtonBase
                    component="button"
                    onClick={() => setExpanded(!expanded)}
                    aria-expanded={expanded}
                    aria-current={isActive ? 'page' : undefined}
                    aria-controls={listId}
                    sx={{ ...rowSx, justifyContent: 'space-between' }}
                >
                    <Typography
                        className="nav-row-name"
                        variant='subtitle2'
                        color={isActive ? 'primary.600' : 'text.primary'}
                        sx={nameSx}
                    >
                        {label(route.name)}
                    </Typography>
                    {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                </ButtonBase>
                <Collapse id={listId} in={expanded} timeout="auto">
                    <List disablePadding sx={{ pl: 2 }}>
                        {route.submenu.map((submenuItem) => {
                            const isCurrent = isNavRouteActive(submenuItem, pathname);
                            return (
                                <ListItem key={submenuItem.path} disablePadding>
                                    <Box
                                        component={Link}
                                        href={submenuItem.path}
                                        onClick={handleClick}
                                        aria-current={isCurrent ? 'page' : undefined}
                                        sx={{ ...rowSx, flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', py: 0.5 }}
                                    >
                                        <Typography
                                            className="nav-row-name"
                                            variant='subtitle2'
                                            color={isCurrent ? 'primary.600' : 'info.600'}
                                            sx={{ ...nameSx, lineHeight: 1.35 }}
                                        >
                                            {label(submenuItem.name)}
                                        </Typography>
                                        {submenuItem.descriptionKey && (
                                            <Typography variant='body2' color='info.400' sx={{ lineHeight: 1.35 }}>
                                                {t(submenuItem.descriptionKey)}
                                            </Typography>
                                        )}
                                    </Box>
                                </ListItem>
                            );
                        })}
                    </List>
                </Collapse>
            </ListItem>
        );
    }

    return (
        <ListItem disablePadding>
            <Box
                component={Link}
                href={route.path}
                onClick={handleClick}
                aria-current={isActive ? 'page' : undefined}
                sx={rowSx}
            >
                <Typography
                    className="nav-row-name"
                    variant='subtitle2'
                    color={isActive ? 'primary.600' : 'text.primary'}
                    sx={nameSx}
                >
                    {label(route.name)}
                </Typography>
            </Box>
        </ListItem>
    )
}

export default MobileListMenuItem
