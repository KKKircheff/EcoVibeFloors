import {defineRouting} from 'next-intl/routing';
import type { Messages } from '@/global';

export type PathNames =
    | '/'
    | '/collections'
    | '/contact'
    | '/blog'
    | '/oak'
    | '/parquet'
    | '/custom-oak'
    | '/hybrid-wood'
    | '/vinyl'
    | '/spc'
    | '/lvt'
    | '/dureco'
    | '/wall-panels'
    | '/room-divider'
    | '/admin';

export type NavRoute = {
    name: string;
    path: PathNames;
    icon: string | undefined;
    visible: boolean;
    submenu?: NavRoute[];
    descriptionKey?: keyof Messages['navigation'];
};

export const navRoutes: NavRoute[] = [
    {
        name: 'Home',
        path: '/',
        icon: '',
        visible: true,
    },
    {
        name: 'Collections',
        path: '/collections',
        icon: '',
        visible: true,
        submenu: [
            {
                name: 'Parquet',
                descriptionKey: 'Parquet_info',
                path: '/parquet',
                icon: '',
                visible: true,
            },
            // {
            //     name: 'Premium Oak Custom Crafted',
            //     path: '/custom-oak',
            //     icon: '',
            //     visible: true,
            // },
            {
                name: 'Hybrid Wood',
                descriptionKey: 'Hybrid_Wood_info',
                path: '/hybrid-wood',
                icon: '',
                visible: true,
            },
            { name: 'SPC', descriptionKey: 'SPC_info', path: '/spc', icon: '', visible: true },
            { name: 'LVT', descriptionKey: 'LVT_info', path: '/lvt', icon: '', visible: true },
            { name: 'Dureco', descriptionKey: 'Dureco_info', path: '/dureco', icon: '', visible: true },
            { name: 'Wall Panels', descriptionKey: 'Wall_Panels_info', path: '/wall-panels', icon: '', visible: true },
            { name: 'Divisio', descriptionKey: 'Divisio_info', path: '/room-divider', icon: '', visible: true },
            // {
            //     name: 'All Collections',
            //     path: '/collections',
            //     icon: '',
            //     visible: true,
            // },
        ],
    },
    {
        name: 'Contact',
        path: '/contact',
        icon: '',
        visible: true,
    },
    {
        name: 'Blog',
        path: '/blog',
        icon: '',
        visible: true,
    },
];

// A section stays marked on its pattern and product pages; home is current only on the home page itself.
export function isNavRouteActive(route: NavRoute, pathname: string): boolean {
    const isOwnPage = route.path === '/'
        ? pathname === '/'
        : pathname === route.path || pathname.startsWith(`${route.path}/`);
    return isOwnPage || (route.submenu?.some((child) => isNavRouteActive(child, pathname)) ?? false);
}

export const routing = defineRouting({
    locales: ['bg', 'en'],
    defaultLocale: 'bg',
    localePrefix: 'always',
});

export type Locale = (typeof routing.locales)[number];
