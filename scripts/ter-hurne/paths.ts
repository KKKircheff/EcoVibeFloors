import path from 'node:path';

// Scripts are always run from the repo root, so cwd is the stable anchor.
const root = process.cwd();
const scraperDir = path.join(root, 'tmp', 'scraper');

export const paths = {
    root,
    scraperDir,
    authFile: path.join(scraperDir, 'auth.json'),
    urlsFile: path.join(scraperDir, 'urls.json'),
    outputDir: path.join(scraperDir, 'output'),
    scratchDir: path.join(scraperDir, 'scratch'),
    priceListsDir: path.join(scraperDir, 'price-lists'),
    priceListsZip: path.join(root, 'tmp', 'products-ter-heurne', 'price lists md.zip'),
    summaryCsv: path.join(scraperDir, 'summary.csv'),
};

export const BASE_URL = 'https://www.terhuerne.com';
export const SITEMAP_URL = `${BASE_URL}/en/sitemap.xml`;
export const PAUSE_MS = 1500;
export const MAX_ERRORS_IN_ROW = 5;

// Price lists in scope. 04_* (laminate, accessories) are out of scope on purpose.
export const PRICE_LIST_FILES = [
    '01_real_wood_parquet.md',
    '01_uniquedesign_panels.md',
    '02_hywood.md',
    '02_silentdesign_acoustic_panels.md',
    '03_dureco_floor.md',
    '03_silentdesign_livingwall.md',
    '05_avatara_design_floor.md',
    '06_soya_lvt.md',
    'divisio-room-divider-products.md',
];
