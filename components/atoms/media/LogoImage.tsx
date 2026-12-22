import Image, { type StaticImageData } from 'next/image';

interface LogoImageProps {
    src: StaticImageData;
    alt: string;
    /** Rendered height in px. Width follows the picture, so a row of logos has equal visual height. */
    height?: number;
}

/** A logo or pictogram at a fixed height (transparent PNG, never cropped). Works in server and client components. */
export function LogoImage({ src, alt, height = 64 }: LogoImageProps) {
    const width = Math.round((src.width / src.height) * height);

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
