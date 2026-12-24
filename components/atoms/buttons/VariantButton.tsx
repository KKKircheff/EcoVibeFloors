import { Box, Typography } from '@mui/material';
import { Link } from '@/i18n/navigation';
import { borderRadius } from '@/lib/styles/borderRadius';

interface VariantButtonProps {
    label: string;
    /** Second line with the real difference, e.g. "клик · 6 мм". */
    detail?: string;
    /** Missing for the current choice: it shows as a marked box, not a link. */
    href?: string;
    /** Tab mode: a button that switches a panel on the same page. Only client parts can pass it (it has a handler). */
    tab?: { id: string; controls: string; selected: boolean; onSelect: () => void };
}

const boxSx = {
    height: '100%',
    borderRadius: borderRadius.no,
    textAlign: 'center',
    border: '2px solid',
    borderColor: 'primary.main',
} as const;

/**
 * One choice in a variant group. A real link, so it works without JavaScript and search engines follow it.
 * The Link is plain (not an MUI Button with component={Link}), the wrapper only paints the box.
 */
export default function VariantButton({ label, detail, href, tab }: VariantButtonProps) {
    const text = (
        <>
            <Typography component="span" variant="body1" fontWeight={600} lineHeight={1.3} display="block" color="inherit">
                {label}
            </Typography>
            {detail && (
                <Typography component="span" variant="body2" lineHeight={1.3} display="block" color="inherit" sx={{ opacity: 0.8 }}>
                    {detail}
                </Typography>
            )}
        </>
    );

    if (tab) {
        return (
            <Box
                component="button"
                type="button"
                role="tab"
                id={tab.id}
                aria-controls={tab.controls}
                aria-selected={tab.selected}
                tabIndex={tab.selected ? 0 : -1}
                onClick={tab.onSelect}
                sx={{
                    ...boxSx,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: 44,
                    px: { xs: 1, md: 2 },
                    py: 0.5,
                    fontFamily: 'inherit',
                    cursor: 'pointer',
                    bgcolor: tab.selected ? 'primary.main' : 'transparent',
                    color: tab.selected ? 'primary.contrastText' : 'primary.main',
                    transition: 'background-color 0.15s',
                    '&:hover': { bgcolor: tab.selected ? 'primary.main' : 'primary.50' },
                    '&:focus-visible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 2 },
                }}
            >
                {text}
            </Box>
        );
    }

    if (!href) {
        return (
            <Box aria-current="page" sx={{ ...boxSx, px: 1, py: 0.5, bgcolor: 'primary.main', color: 'primary.contrastText', cursor: 'default', userSelect: 'none' }}>
                {text}
            </Box>
        );
    }

    return (
        <Box
            sx={{
                ...boxSx,
                color: 'primary.main',
                transition: 'background-color 0.15s',
                '&:hover': { bgcolor: 'primary.50' },
                // The outline sits on the box, because the link inside has no own background.
                '&:has(a:focus-visible)': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 2 },
            }}
        >
            <Link
                href={href}
                style={{
                    display: 'block',
                    height: '100%',
                    boxSizing: 'border-box',
                    padding: '4px 8px',
                    color: 'inherit',
                    textDecoration: 'none',
                    outline: 'none',
                    textAlign: 'center',
                }}
            >
                {text}
            </Link>
        </Box>
    );
}
