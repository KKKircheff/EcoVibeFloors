import type {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

import bundleAnalyzer from '@next/bundle-analyzer';
const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const withBundleAnalyzer = bundleAnalyzer({
    enabled: process.env.ANALYZE === 'true',
});
const nextConfig: NextConfig = {
    allowedDevOrigins: ['127.0.0.1'],
    images: {
        // Light copies are ready in Storage (npm run images:light), so no server resizes photos at runtime.
        loader: 'custom',
        loaderFile: './lib/images/imageLoader.ts',
        // 640 and 1200 = the light copies (LIGHT_WIDTHS), 2400 = the original.
        deviceSizes: [640, 1200, 2400],
        imageSizes: [],
        qualities: [75, 90],
    },
    modularizeImports: {
        '@mui/icons-material': {
            transform: '@mui/icons-material/{{member}}',
        },
    },
    experimental: {
        optimizePackageImports: ['@mui/material', '@mui/icons-material'],
    },
    compiler: {
        removeConsole: process.env.NODE_ENV === 'production',
        reactRemoveProperties: process.env.NODE_ENV === 'production',
    },
    // SEO: Redirect legacy URLs to current structure
    // Fixes 287+ 404 errors from old URL patterns in Google Search Console
    redirects: async () => [
        // Old /collections/ prefix URLs -> remove /collections/ segment
        {
            source: '/:locale(en|bg)/collections/hybrid-wood/:pattern/:slug',
            destination: '/:locale/hybrid-wood/:pattern/:slug',
            permanent: true,
        },
        // Floer is gone: its product pages have no SPC/LVT twin, so they land on the category page (no chains).
        {
            source: '/:locale(en|bg)/collections/click-vinyl/:pattern/:slug',
            destination: '/:locale/spc',
            statusCode: 301,
        },
        {
            source: '/:locale(en|bg)/collections/glue-down-vinyl/:pattern/:slug',
            destination: '/:locale/lvt',
            statusCode: 301,
        },
        {
            source: '/:locale(en|bg)/collections/oak/:pattern/:slug',
            destination: '/:locale/parquet/:pattern/:slug',
            statusCode: 301,
        },
        // Old pattern collection pages (without product slug)
        {
            source: '/:locale(en|bg)/collections/hybrid-wood/:pattern',
            destination: '/:locale/hybrid-wood/:pattern',
            permanent: true,
        },
        {
            source: '/:locale(en|bg)/collections/click-vinyl/:pattern',
            destination: '/:locale/spc',
            statusCode: 301,
        },
        {
            source: '/:locale(en|bg)/collections/glue-down-vinyl/:pattern',
            destination: '/:locale/lvt',
            statusCode: 301,
        },
        {
            source: '/:locale(en|bg)/collections/oak/:pattern',
            destination: '/:locale/parquet/:pattern',
            statusCode: 301,
        },
        // /oak became /parquet (DIG oak + Ter Hürne parquet). statusCode 301 on purpose: permanent: true sends 308.
        {
            source: '/:locale(en|bg)/oak',
            destination: '/:locale/parquet',
            statusCode: 301,
        },
        {
            source: '/:locale(en|bg)/oak/:path*',
            destination: '/:locale/parquet/:path*',
            statusCode: 301,
        },
        // Floer click/glue-down vinyl -> the new SPC / LVT categories. statusCode 301 on purpose (permanent: true = 308).
        {
            source: '/:locale(en|bg)/click-vinyl',
            destination: '/:locale/spc',
            statusCode: 301,
        },
        {
            source: '/:locale(en|bg)/click-vinyl/:path*',
            destination: '/:locale/spc',
            statusCode: 301,
        },
        {
            source: '/:locale(en|bg)/glue-down-vinyl',
            destination: '/:locale/lvt',
            statusCode: 301,
        },
        {
            source: '/:locale(en|bg)/glue-down-vinyl/:path*',
            destination: '/:locale/lvt',
            statusCode: 301,
        },
        // Old pattern names (fishbone, plank) -> collection landing page
        {
            source: '/:locale(en|bg)/hybrid-wood/fishbone/:slug',
            destination: '/:locale/hybrid-wood',
            permanent: true,
        },
        {
            source: '/:locale(en|bg)/hybrid-wood/plank/:slug',
            destination: '/:locale/hybrid-wood',
            permanent: true,
        },
        {
            source: '/:locale(en|bg)/hybrid-wood/fishbone',
            destination: '/:locale/hybrid-wood',
            permanent: true,
        },
        {
            source: '/:locale(en|bg)/hybrid-wood/plank',
            destination: '/:locale/hybrid-wood',
            permanent: true,
        },
        // No-locale-prefix URLs are handled by the next-intl middleware,
        // which redirects to the user's NEXT_LOCALE cookie preference or bg (defaultLocale).
    ],
    // Cache optimization for Firebase App Hosting
    // Note: /_next/static is already handled automatically by Next.js (content-hashed, immutable)
    headers: async () => [
        {
            // Cache images for 1 year
            source: '/images/:path*',
            headers: [
                {
                    key: 'Cache-Control',
                    value: 'public, max-age=31536000, s-maxage=31536000, immutable',
                },
            ],
        },
        {
            // Cache fonts for 1 year
            source: '/fonts/:path*',
            headers: [
                {
                    key: 'Cache-Control',
                    value: 'public, max-age=31536000, s-maxage=31536000, immutable',
                },
            ],
        },
    ],
};

export default withBundleAnalyzer(withNextIntl(nextConfig));
