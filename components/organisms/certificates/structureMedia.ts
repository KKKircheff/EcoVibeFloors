import type { LogoKey, PictogramKey, renderFiles } from '@/components/organisms/certificates/thMedia';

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

export interface StructureLine {
    key: StructureKey;
    render: keyof typeof renderFiles;
    pictograms: PictogramKey[];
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
const soyaTail: PictogramKey[] = ['suitable-for-bathrooms', 'quiet', 'warranty-20-years-domestic', 'underfloor-heating'];

/** Order = order in the messages (`certificatesPage.structures.lines`). Pictograms and logos follow the Ter Hürne price list. */
export const STRUCTURE_LINES: StructureLine[] = [
    {
        key: 'parquet',
        render: 'parquet',
        pictograms: ['warranty-30-years-domestic', 'click-it-easy', 'tongue-and-groove-herringbone', 'underfloor-heating'],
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
        pictograms: ['warranty-lifetime-domestic', 'click-it-easy-pro', 'click-it-easy-hb', 'swell-protected', 'robust', 'underfloor-heating'],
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
        pictograms: ['water-resistant-48h', 'smart-connect-pro-aqua', 'usage-class-23', 'usage-class-32', 'warranty-30-years-domestic', 'underfloor-heating'],
        logos: durecoLogos,
    },
    {
        key: 'durecoStrong',
        render: 'durecoStrong',
        pictograms: ['water-resistant-48h', 'usage-class-23', 'usage-class-33', 'anti-static', 'glue-down-optional', 'warranty-30-years-domestic', 'underfloor-heating'],
        logos: durecoLogos,
    },
    {
        key: 'soyaPro',
        render: 'soyaPro',
        pictograms: ['glue-down', 'usage-class-23', 'usage-class-33', 'usage-class-42', 'anti-slip-r10', ...soyaTail],
        logos: soyaLogos,
    },
    {
        key: 'soyaComfort',
        render: 'soyaComfort',
        pictograms: ['click-it-easy', 'usage-class-23', 'usage-class-33', ...soyaTail],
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
        pictograms: ['lock-it-easy', 'usage-class-23', 'usage-class-34', ...soyaTail],
        logos: soyaLogos,
    },
    {
        key: 'soyaSolid',
        render: 'soyaSolid',
        pictograms: ['lock-it-easy', 'usage-class-23', 'usage-class-34', ...soyaTail],
        logos: soyaLogos,
    },
];
