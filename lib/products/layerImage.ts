import type { Product } from '@/types/products';

type LayerProduct = Pick<Product, 'brand' | 'collection' | 'productLine' | 'series' | 'pattern'>;

/**
 * Which "layers of the floor" picture fits this product, or null when Ter Hürne gives no render for it
 * (wall panels, Divisio) or it is another brand: their renders may only promote their own floors.
 */
function layerImageKey({ brand, collection, productLine, series, pattern }: LayerProduct): string | null {
    if (brand !== 'ter-hurne') return null;
    const line = productLine?.startsWith('soya') ? 'soya' : productLine;

    switch (collection) {
        case 'parquet':
            return line === 'naturholz' ? 'parquet' : null;
        case 'hybrid-wood':
            // Herringbone planks have another click joint, and the picture names it.
            return pattern.startsWith('herringbone') ? 'hywood-herringbone' : 'hywood';
        case 'dureco':
            return series === 'silent' || series === 'strong' ? `dureco-${series}` : null;
        case 'lvt':
            if (line === 'avatara') return series === 'pro' ? 'avatara-pro' : null;
            return line === 'soya' && (series === 'pro' || series === 'comfort') ? `soya-${series}` : null;
        case 'spc':
            if (line === 'avatara') return series === 'perform' ? 'avatara-perform' : null;
            return line === 'soya' && (series === 'perform' || series === 'solid') ? `soya-${series}` : null;
        default:
            return null;
    }
}

/** Public path of the last gallery image. Files are built by utils/layer-images/make-layer-images.cjs. */
export function layerImagePath(product: LayerProduct, locale: string): string | null {
    const key = layerImageKey(product);
    return key && `/images/ter-hurne/layers/${key}-${locale === 'bg' ? 'bg' : 'en'}.webp`;
}
