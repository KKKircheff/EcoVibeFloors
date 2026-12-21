import { Accordion, AccordionDetails, AccordionSummary, Stack, Typography } from '@mui/material';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

export interface FaqItem {
    q: string;
    a: string;
}

interface FaqListProps {
    items: FaqItem[];
    /** Makes the aria ids unique when two lists share a page. */
    idPrefix?: string;
}

// All items start closed. AccordionSummary is a button, so Tab / Enter / Space work.
export function FaqList({ items, idPrefix = 'faq' }: FaqListProps) {
    return (
        <Stack spacing={2} width="100%" maxWidth="1000px" mx="auto">
            {items.map((item, index) => (
                <Accordion
                    key={index}
                    elevation={0}
                    disableGutters
                    sx={{
                        bgcolor: 'transparent',
                        '&:before': { display: 'none' },
                        '&.Mui-expanded': { margin: 0 },
                    }}
                >
                    <AccordionSummary
                        expandIcon={<ChevronRightIcon />}
                        aria-controls={`${idPrefix}-${index}-content`}
                        id={`${idPrefix}-${index}-header`}
                        sx={{
                            bgcolor: 'primary.500',
                            color: 'primary.contrastText',
                            px: 3,
                            py: 2,
                            borderRadius: 0,
                            transition: 'all 0.3s',
                            '&:hover, &.Mui-expanded': { bgcolor: 'primary.600' },
                            '&.Mui-expanded': { minHeight: 'auto' },
                            '& .MuiAccordionSummary-content': { my: 0 },
                            '& .MuiAccordionSummary-expandIconWrapper': {
                                color: 'primary.contrastText',
                                transition: 'transform 0.3s',
                                '&.Mui-expanded': { transform: 'rotate(90deg)' },
                            },
                        }}
                    >
                        <Typography variant="subtitle2" fontWeight={500} color="inherit">
                            {item.q}
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails
                        sx={{
                            bgcolor: 'white',
                            px: 3,
                            py: 3,
                            border: '1px solid',
                            borderTop: 0,
                            borderColor: 'primary.100',
                            borderBottomLeftRadius: 2,
                            borderBottomRightRadius: 2,
                        }}
                    >
                        <Typography variant="body1" color="info.400">
                            {item.a}
                        </Typography>
                    </AccordionDetails>
                </Accordion>
            ))}
        </Stack>
    );
}
