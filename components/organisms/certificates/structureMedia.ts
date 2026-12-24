import type { LogoKey, renderFiles } from '@/components/organisms/certificates/thMedia';

export type StructureKey =
    | 'parquet'
    | 'hywood'
    | 'durecoSilent'
    | 'durecoStrong'
    | 'soyaPro'
    | 'soyaComfort'
    | 'soyaPerform'
    | 'soyaSolid';

export type CaptionKey = 'coreSmoked' | 'exceptEstateNoblesse' | 'onlyEstate' | 'onlyPlanks';

/** Circle center in % of the render; `n` matches the layer number in the messages. */
export interface LayerPoint {
    n: string;
    left: number;
    top: number;
}

// The founder checked the positions on a 640 px wide sheet; the sheet height differs a little per render.
function points(sheetHeight: number, ...list: [string, number, number][]): LayerPoint[] {
    return list.map(([n, x, y]) => ({ n, left: (x / 640) * 100, top: (y / sheetHeight) * 100 }));
}

export interface StructureLine {
    key: StructureKey;
    render: keyof typeof renderFiles;
    /** Where each layer number sits on the render. */
    points: LayerPoint[];
    /** `caption` is printed under the logo only where the Ter Hürne price list prints it for that line. */
    logos: { file: LogoKey; caption?: CaptionKey }[];
}

const soyaLogos: StructureLine['logos'] = [
    { file: 'emission-a-plus' },
    { file: 'greenguard-gold' },
    { file: 'hpd' },
    { file: 'indoor-air-comfort-gold' },
    { file: 'phthalate-free-soya' },
    { file: 'scs-verified-epd' },
    { file: 'scs-verified-hpd' },
    { file: 'ul-certified-epd' },
];
const durecoLogos: StructureLine['logos'] = [
    { file: 'emission-a-plus' },
    { file: 'blue-angel-uz176' },
    { file: 'pefc' },
    { file: 'eco-institut-dureco-iko' },
    { file: 'plastic-free-100' },
    { file: 'water-stop-48h' },
    { file: 'carb2' },
    { file: 'made-in-germany' },
];

/** Order = order in the messages (`certificatesPage.structures.lines`). Logos follow the Ter Hürne price list. */
export const STRUCTURE_LINES: StructureLine[] = [
    {
        key: 'parquet',
        render: 'parquet',
        points: points(480, ['1a', 150, 60], ['1b', 330, 60], ['2', 170, 185], ['3', 210, 270], ['4', 220, 385]),
        logos: [
            { file: 'blue-angel-uz176', caption: 'coreSmoked' },
            { file: 'eco-institut-parquet', caption: 'coreSmoked' },
            { file: 'epd-ibu' },
            { file: 'pefc', caption: 'exceptEstateNoblesse' },
            { file: 'fsc', caption: 'onlyEstate' },
            { file: 'real-wood' },
            { file: 'carb2' },
            { file: 'made-in-germany' },
        ],
    },
    {
        key: 'hywood',
        render: 'hywood',
        points: points(478, ['1a', 150, 60], ['1b', 330, 60], ['2', 170, 178], ['3', 330, 234], ['4', 220, 272], ['5', 88, 279], ['6', 160, 327], ['7', 200, 388]),
        logos: [
            { file: 'emission-a-plus' },
            { file: 'blue-angel-uz176' },
            { file: 'eco-institut-hywood' },
            { file: 'fsc', caption: 'onlyPlanks' },
            { file: 'real-wood' },
            { file: 'carb2' },
            { file: 'made-in-germany' },
        ],
    },
    {
        key: 'durecoSilent',
        render: 'durecoSilent',
        points: points(478, ['1', 240, 85], ['2', 180, 185], ['3', 230, 258], ['4', 82, 272], ['5', 220, 365]),
        logos: durecoLogos,
    },
    {
        key: 'durecoStrong',
        render: 'durecoStrong',
        points: points(478, ['1', 240, 85], ['2', 180, 185], ['3', 230, 258], ['4', 82, 275], ['5', 220, 375]),
        logos: durecoLogos,
    },
    {
        key: 'soyaPro',
        render: 'soyaPro',
        points: points(478, ['1', 180, 50], ['2', 270, 125], ['3', 190, 185], ['4', 200, 260]),
        logos: soyaLogos,
    },
    {
        key: 'soyaComfort',
        render: 'soyaComfort',
        points: points(478, ['1', 180, 50], ['2', 270, 125], ['3', 190, 180], ['4', 340, 240], ['5', 200, 285], ['6', 200, 385]),
        logos: [
            { file: 'emission-a-plus' },
            { file: 'pefc' },
            { file: 'ibu-mark' },
            { file: 'indoor-air-comfort-gold' },
            { file: 'phthalate-free-soya' },
        ],
    },
    {
        key: 'soyaPerform',
        render: 'soyaPerform',
        points: points(478, ['1', 180, 50], ['2', 270, 125], ['3', 190, 180], ['4', 340, 243], ['5', 190, 283], ['6', 235, 345], ['7', 190, 400]),
        logos: soyaLogos,
    },
    {
        key: 'soyaSolid',
        render: 'soyaSolid',
        points: points(478, ['1', 180, 50], ['2', 270, 125], ['3', 190, 180], ['4', 210, 270], ['5', 220, 380]),
        logos: soyaLogos,
    },
];
