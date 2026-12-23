'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { Stack, Typography, Box, CardContent, Card } from '@mui/material';
import { useRouter } from '@/i18n/navigation';
import { borderRadius } from '@/lib/styles/borderRadius';

export interface ProductCollectionCardProps {
    title: string;
    dimensions?: string;
    description: string;
    mainImage: string;
    hoverImage: string;
    imageAlt: string;
    navigationUrl: string;
}

export function ProductCollectionCard({
    title,
    dimensions,
    description,
    mainImage,
    hoverImage,
    imageAlt,
    navigationUrl
}: ProductCollectionCardProps) {
    const router = useRouter();

    const [isHovered, setIsHovered] = useState(false);
    const [hoverImageLoaded, setHoverImageLoaded] = useState(false);

    const handleClick = () => {
        router.push(navigationUrl);
    };

    const handleHoverImageLoad = () => {
        setHoverImageLoaded(true);
    };

    const handleMouseEnter = () => {
        setIsHovered(true);
    };

    return (
        <Box sx={{ position: 'relative', height: '100%' }}>
            {/* Always visible: text must be in the server HTML. The grey box below shows until the photo paints. */}
            <Card
                onClick={handleClick}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={() => setIsHovered(false)}
                sx={{
                    cursor: 'pointer',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    height: '100%',
                    borderRadius: borderRadius.md,
                    '&:hover': {
                        transform: 'scale(102%)',
                    },
                }}
            >
                <Box
                    borderRadius={0}
                    sx={{
                        position: 'relative',
                        width: '100%',
                        paddingBottom: '66.67%', // 3:2 aspect ratio
                        overflow: 'hidden',
                        bgcolor: 'grey.200',
                    }}
                >
                    <Image
                        src={mainImage}
                        alt={imageAlt}
                        fill
                        sizes="(max-width: 900px) 100vw, 50vw"
                        loading="lazy"
                        style={{
                            objectFit: 'cover',
                            opacity: isHovered && hoverImageLoaded ? 0 : 1,
                            transition: 'opacity 0.3s ease-in-out',
                        }}
                    />

                    {/* Hover image - only load when needed */}
                    {(isHovered || hoverImageLoaded) && mainImage !== hoverImage && (
                        <Image
                            src={hoverImage}
                            alt={imageAlt}
                            fill
                            sizes="(max-width: 900px) 100vw, 50vw"
                            loading="lazy"
                            onLoad={handleHoverImageLoad}
                            style={{
                                objectFit: 'cover',
                                opacity: isHovered && hoverImageLoaded ? 1 : 0,
                                transition: 'opacity 0.3s ease-in-out',
                            }}
                        />
                    )}
                </Box>

                <CardContent>
                    <Stack spacing={1} sx={{ p: { xs: 0, md: 2 } }}>
                        <Typography variant="h4" component="h3" gutterBottom sx={{ flexGrow: 1 }}>
                            {title}
                        </Typography>
                        <Stack spacing={1}>
                            {dimensions && (
                                <Typography>
                                    {dimensions}
                                </Typography>
                            )}
                            <Typography variant="body1">
                                {description}
                            </Typography>
                        </Stack>
                    </Stack>
                </CardContent>
            </Card>
        </Box>
    );
}
