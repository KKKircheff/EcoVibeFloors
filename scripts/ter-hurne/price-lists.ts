import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { paths, PRICE_LIST_FILES } from './paths';

export type PriceListEntry = {
    articleNo: string;
    file: string;
    /** File name without number prefix and extension, e.g. "hywood". */
    productLine: string;
    /** The "## " heading the row sits under, e.g. "Hywood — Classic Collection – EVO (planks)". */
    section: string;
    name: string;
    /** EUR, excl. VAT, before the 4.9% surcharge. */
    listPrice: number | null;
    /** "m2" only when the price-list header says €/m². Null = the list does not say. */
    unit: 'm2' | 'PU' | null;
    priceNote: string | null;
};

// Windows ships bsdtar, which reads zip files. This avoids adding a zip package.
function ensureUnzipped(): void {
    const marker = path.join(paths.priceListsDir, PRICE_LIST_FILES[0]);
    if (fs.existsSync(marker)) return;
    fs.mkdirSync(paths.priceListsDir, { recursive: true });
    execFileSync('tar', ['-xf', paths.priceListsZip, '-C', paths.priceListsDir]);
}

const cells = (line: string) => line.split('|').slice(1, -1).map((c) => c.trim());
const euro = (s: string | undefined) => {
    const n = Number((s ?? '').replace(/[^\d.]/g, ''));
    return s && Number.isFinite(n) && n > 0 ? n : null;
};
const productLineOf = (file: string) => file.replace(/^\d+_/, '').replace(/\.md$/, '');

export function loadArticleNumbers(): Map<string, PriceListEntry> {
    ensureUnzipped();
    const result = new Map<string, PriceListEntry>();

    for (const file of PRICE_LIST_FILES) {
        const lines = fs.readFileSync(path.join(paths.priceListsDir, file), 'utf8').split(/\r?\n/);
        let section = '';
        let header: string[] = [];

        for (const line of lines) {
            if (line.startsWith('## ')) section = line.slice(3).trim();
            if (!line.startsWith('|')) continue;
            const row = cells(line);

            if (row.includes('Продукт') || row.includes('Арт. №')) {
                header = row;
                continue;
            }
            const articleNo = row.find((c) => /^110\d{7}$/.test(c));
            if (!articleNo || result.has(articleNo)) continue;

            if (file === 'divisio-room-divider-products.md') {
                // Divisio has no "Цена" column. Its summary table gives RRP and dealer prices per packaging unit.
                const get = (h: string) => row[header.indexOf(h)];
                result.set(articleNo, {
                    articleNo,
                    file,
                    productLine: productLineOf(file),
                    section: get('Колекция') ?? section,
                    name: get('Продукт') ?? '',
                    listPrice: euro(get('RRP')),
                    unit: 'PU',
                    priceNote: 'Divisio has no "Цена" column: listPrice is the RRP column, per packaging unit',
                });
                continue;
            }

            const priceCol = header.findIndex((h) => h.startsWith('Цена'));
            const articleCol = header.indexOf('Артикул №');
            const isPerM2 = /€\/m²/.test(header[priceCol] ?? '');
            result.set(articleNo, {
                articleNo,
                file,
                productLine: productLineOf(file),
                section,
                name: row[0] ?? '',
                listPrice: euro(row[priceCol]),
                unit: isPerM2 ? 'm2' : null,
                priceNote: isPerM2 || articleCol < 0 ? null : 'Price-list header has no unit',
            });
        }
    }
    return result;
}
