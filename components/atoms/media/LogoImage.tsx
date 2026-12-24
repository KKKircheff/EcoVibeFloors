import Image, { type StaticImageData } from 'next/image';

interface LogoImageProps {
    src: StaticImageData;
    alt: string;
    /** Rendered height in px. Width follows the picture, so a row of logos has equal visual height. */
    height?: number;
    /**
     * Logos of mixed shapes in one grid: every logo covers about the same area, so a wide one does not look bigger
     * than a square one. `height` is then the tallest a logo may get.
     */
    balanced?: boolean;
}

// A square logo stays a little under the tallest height, so a tall one has room to grow.
const SQUARE_SHARE = 0.9;

/** A logo or pictogram at a fixed height (transparent PNG, never cropped). Works in server and client components. */
export function LogoImage({ src, alt, height: maxHeight = 64, balanced = false }: LogoImageProps) {
    const ratio = src.width / src.height;
    const height = balanced ? Math.min(maxHeight, Math.round((maxHeight * SQUARE_SHARE) / Math.sqrt(ratio))) : maxHeight;
    const width = Math.round(ratio * height);

    return (
        <Image
            src={src}
            alt={alt}
            // The real shown width, so Next picks the smallest file that is still sharp.
            sizes={`${width}px`}
            quality={90}
            style={{ height, width: 'auto', maxWidth: '100%', objectFit: 'contain', display: 'block' }}
        />
    );
}
