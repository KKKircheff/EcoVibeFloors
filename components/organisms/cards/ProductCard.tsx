'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { Stack, Typography, Box } from '@mui/material';
import { useLocale, useTranslations } from 'next-intl';
import { CardProduct, getPriceUnit } from '@/types/products';
import { useRouter } from '@/i18n/navigation';
import { borderRadius } from '@/lib/styles/borderRadius';
import { getStorageUrl } from '@/lib/utils/getStorageUrl';
import { toRouteCollection } from '@/lib/products/catalogue';
import { AuthenticatedPrice } from '@/components/molecules/price/AuthenticatedPrice';
import OriginBadge from '@/components/atoms/badges/OriginBadge';
import { resolveOrigin } from '@/lib/products/origin';
import { describeInfoPart } from '@/lib/products/filters';
import { ProductInfoRow } from '@/components/atoms/typography/ProductInfoRow';

export interface ProductCardProps {
    product: CardProduct;
    // Ter Hürne range only: show the price unit (м² / бр. / пакет). Older cards stay as they are.
    showPriceUnit?: boolean;
}
export function ProductCard({ product, showPriceUnit = false }: ProductCardProps) {
    const t = useTranslations();
    const locale = useLocale();
    const router = useRouter();

    const [isHovered, setIsHovered] = useState(false);
    const [hoverImageLoaded, setHoverImageLoaded] = useState(false);

    const localizedContent = product.i18n[locale as keyof typeof product.i18n];
    const infoLabels = product.infoRow.map((slot) =>
        slot
            .map((part) => {
                const { path, values } = describeInfoPart(product.collection, part, locale);
                return t(path as 'filters.title', values);
            })
            .join(' ')
    );

    // Index 0 = gallery card, index 1 = hover. Matches the admin ProductImageManager labels.
    const mainImageIndex = product.displayImages?.[0] ?? 0;
    const hoverImageIndex = product.displayImages?.[1] ?? 1;

    const mainImage = product.images[mainImageIndex];
    const hoverImage = product.images[hoverImageIndex] || mainImage;

    const mainImageUrls = getStorageUrl(
        product.collection,
        product.pattern,
        product.sku,
        mainImage
    );

    const hoverImageUrls = getStorageUrl(
        product.collection,
        product.pattern,
        product.sku,
        hoverImage
    );

    const mainImageUrl = mainImageUrls.full;
    const hoverImageUrl = hoverImageUrls.full;

    const handleClick = () => {
        router.push(`/${toRouteCollection(product.collection)}/${product.pattern}/${product.slug}`);
    };

    const handleHoverImageLoad = () => {
        setHoverImageLoaded(true);
    };

    const handleMouseEnter = () => {
        setIsHovered(true);
    };

    const formatDimensions = (dimensions: { length?: string; width?: string; thickness?: string }): string => {
        if (!dimensions.length || !dimensions.width || !dimensions.thickness) {
            return '';
        }
        const unit = t('products.units.mm');
        return `${dimensions.length} × ${dimensions.width} × ${dimensions.thickness} ${unit}`;
    };
    return (
        <Box sx={{ position: 'relative', height: '100%' }}>
            {/* Always visible: text must be in the server HTML. The grey box below shows until the photo paints. */}
            <Stack
                onClick={handleClick}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={() => setIsHovered(false)}
                spacing={1}
                sx={{
                    cursor: 'pointer',
                    transition: 'transform 0.2s',
                    height: '100%',
                    '&:hover': {
                        transform: 'scale(102%)',
                    },
                }}
            >
                <Box
                    borderRadius={borderRadius.sm}
                    sx={{ position: 'relative', width: '100%', paddingBottom: '120%', bgcolor: 'grey.200' }}>
                    <OriginBadge
                        origin={resolveOrigin(product)}
                        sx={{ position: 'absolute', top: 8, left: 8, zIndex: 1 }}
                    />
                    <Image
                        src={mainImageUrl}
                        alt={product.imageAlt[locale as keyof typeof product.imageAlt]}
                        fill
                        loading="lazy"
                        sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        style={{
                            borderRadius: borderRadius.md,
                            objectFit: 'cover',
                            opacity: isHovered && hoverImageLoaded ? 0 : 1,
                            transition: 'opacity 0.3s ease-in-out',
                        }}
                    />

                    {/* Hover image - only load when needed */}
                    {(isHovered || hoverImageLoaded) && mainImage !== hoverImage && (
                        <Image
                            src={hoverImageUrl}
                            alt={product.imageAlt[locale as keyof typeof product.imageAlt]}
                            fill
                            loading="lazy"
                            sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw"
                            onLoad={handleHoverImageLoad}
                            style={{
                                borderRadius: borderRadius.md,
                                objectFit: 'cover',
                                opacity: isHovered && hoverImageLoaded ? 1 : 0,
                                transition: 'opacity 0.3s ease-in-out',
                            }}
                        />
                    )}
                </Box>

                <Stack spacing={1} sx={{ flexGrow: 1, p: 2 }}>
                    <Typography variant="h4" component="h3" gutterBottom sx={{ flexGrow: 1 }}>
                        {localizedContent.name}
                    </Typography>
                    <Stack direction="column" spacing={0.5}>
                        <ProductInfoRow labels={infoLabels} />
                        {/* The page already names the category, so phones drop this word (desktop keeps it). */}
                        <Typography variant="subtitle2" sx={{ display: { xs: 'none', md: 'block' } }}>
                            {t(`collections.names.${product.collection}`)}
                        </Typography>
                        <Typography variant='subtitle2'>
                            {product.specifications?.dimensions && formatDimensions(product.specifications.dimensions)}
                        </Typography>
                        <AuthenticatedPrice
                            price={product.price}
                            variant="subtitle2"
                            color="primary.600"
                            fontWeight='500'
                            direction='row'
                            unit={showPriceUnit ? getPriceUnit(product) : undefined}
                        />
                    </Stack>
                </Stack>
            </Stack>
        </Box >
    );
}
