import {defineRouting} from 'next-intl/routing';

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
    | '/click-vinyl'
    | '/glue-down-vinyl'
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
                path: '/hybrid-wood',
                icon: '',
                visible: true,
            },
            {
                name: 'Click Vinyl',
                path: '/click-vinyl',
                icon: '',
                visible: true,
            },
            {
                name: 'Glue-Down Vinyl',
                path: '/glue-down-vinyl',
                icon: '',
                visible: true,
            },
            { name: 'SPC', path: '/spc', icon: '', visible: true },
            { name: 'LVT', path: '/lvt', icon: '', visible: true },
            { name: 'Dureco', path: '/dureco', icon: '', visible: true },
            { name: 'Wall Panels', path: '/wall-panels', icon: '', visible: true },
            { name: 'Divisio', path: '/room-divider', icon: '', visible: true },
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

export const routing = defineRouting({
    locales: ['bg', 'en'],
    defaultLocale: 'bg',
    localePrefix: 'always',
});

export type Locale = (typeof routing.locales)[number];
