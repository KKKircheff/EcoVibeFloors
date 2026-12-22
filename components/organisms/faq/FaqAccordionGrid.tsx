import { cache } from 'react';
import { Accordion, AccordionDetails, AccordionSummary, Grid, Typography } from '@mui/material';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

export interface FaqAccordionItem {
    question: string;
    answer: string;
}

interface FaqAccordionGridProps {
    items: FaqAccordionItem[];
    /** Makes the aria ids unique when two lists share a page. */
    idPrefix?: string;
    /** Emit FAQPage JSON-LD. Only the first grid on a page emits it. */
    jsonLd?: boolean;
}

// Search engines want one FAQPage per page. cache() is per request on the server,
// so this flag never leaks from one page render to another.
const jsonLdState = cache(() => ({ emitted: false }));

// The one FAQ look for the whole site (moved from the home FAQ). Spacing comes only from the Grid gap:
// the Accordion has a fixed zero margin, so opening an item never changes the space above it.
export function FaqAccordionGrid({ items, idPrefix = 'faq', jsonLd = true }: FaqAccordionGridProps) {
    let schemaJson: string | null = null;
    if (jsonLd && items.length > 0) {
        const state = jsonLdState();
        if (!state.emitted) {
            state.emitted = true;
            schemaJson = JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: items.map((item) => ({
                    '@type': 'Question',
                    name: item.question,
                    acceptedAnswer: { '@type': 'Answer', text: item.answer },
                })),
            });
        }
    }

    return (
        <>
            {schemaJson && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schemaJson }} />}

            <Grid container spacing={2}>
                {items.map((item, index) => (
                    <Grid key={index} size={{ xs: 12, md: 6 }}>
                        <Accordion
                            elevation={0}
                            disableGutters
                            defaultExpanded={index === 0}
                            sx={{
                                bgcolor: 'transparent',
                                m: 0,
                                '&:before': { display: 'none' },
                            }}
                        >
                            <AccordionSummary
                                expandIcon={
                                    <ChevronRightIcon
                                        sx={{
                                            color: 'info.50',
                                            transition: 'transform 0.3s',
                                        }}
                                    />
                                }
                                aria-controls={`${idPrefix}-${index}-content`}
                                id={`${idPrefix}-${index}-header`}
                                sx={{
                                    bgcolor: 'primary.500',
                                    color: 'primary.contrastText',
                                    px: 3,
                                    py: 2,
                                    borderRadius: 0,
                                    transition: 'all 0.3s',
                                    '&:hover': {
                                        bgcolor: 'primary.600',
                                        color: 'primary.contrastText',
                                    },
                                    '&.Mui-expanded': {
                                        minHeight: 'auto',
                                        bgcolor: 'primary.600',
                                        color: 'primary.contrastText',
                                    },
                                    '& .MuiAccordionSummary-content': {
                                        my: 0,
                                        '&.Mui-expanded': {
                                            my: 0,
                                        },
                                    },
                                    '& .MuiAccordionSummary-expandIconWrapper': {
                                        color: 'primary.contrastText',
                                        '&.Mui-expanded': {
                                            transform: 'rotate(90deg)',
                                        },
                                    },
                                }}
                            >
                                <Typography variant="subtitle2" sx={{ fontWeight: 500, color: 'inherit' }}>
                                    {item.question}
                                </Typography>
                            </AccordionSummary>
                            <AccordionDetails
                                sx={{
                                    bgcolor: 'white',
                                    px: 3,
                                    py: 3,
                                    borderLeft: '1px solid',
                                    borderRight: '1px solid',
                                    borderBottom: '1px solid',
                                    borderColor: 'primary.100',
                                    borderBottomLeftRadius: 2,
                                    borderBottomRightRadius: 2,
                                }}
                            >
                                <Typography variant="body1" color="info.400">
                                    {item.answer}
                                </Typography>
                            </AccordionDetails>
                        </Accordion>
                    </Grid>
                ))}
            </Grid>
        </>
    );
}
