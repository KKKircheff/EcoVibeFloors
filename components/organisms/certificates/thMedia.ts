import type { StaticImageData } from 'next/image';

// Ter Hürne media (partner agreement: only to promote Ter Hürne products). Static imports give width, height and a hashed URL.
import emissionAPlus from '../../../public/images/ter-hurne/logos/emission-a-plus.png';
import pefc from '../../../public/images/ter-hurne/logos/pefc.png';
import epdIbu from '../../../public/images/ter-hurne/logos/epd-ibu.png';
import blueAngel from '../../../public/images/ter-hurne/logos/blue-angel-uz176.png';
import fsc from '../../../public/images/ter-hurne/logos/fsc.png';
import ecoInstitutParquet from '../../../public/images/ter-hurne/logos/eco-institut-parquet.png';
import ecoInstitutHywood from '../../../public/images/ter-hurne/logos/eco-institut-hywood.png';
import ecoInstitutDureco from '../../../public/images/ter-hurne/logos/eco-institut-dureco-iko.png';
import realWood from '../../../public/images/ter-hurne/logos/real-wood.png';
import carb2 from '../../../public/images/ter-hurne/logos/carb2.png';
import madeInGermany from '../../../public/images/ter-hurne/logos/made-in-germany.png';
import plasticFree from '../../../public/images/ter-hurne/logos/plastic-free-100.png';
import waterStop48h from '../../../public/images/ter-hurne/logos/water-stop-48h.png';
import greenguardGold from '../../../public/images/ter-hurne/logos/greenguard-gold.png';
import hpd from '../../../public/images/ter-hurne/logos/hpd.png';
import indoorAirComfortGold from '../../../public/images/ter-hurne/logos/indoor-air-comfort-gold.png';
import phthalateFree from '../../../public/images/ter-hurne/logos/phthalate-free-soya.png';
import scsVerifiedEpd from '../../../public/images/ter-hurne/logos/scs-verified-epd.png';
import scsVerifiedHpd from '../../../public/images/ter-hurne/logos/scs-verified-hpd.png';
import ulCertifiedEpd from '../../../public/images/ter-hurne/logos/ul-certified-epd.png';
import ibuMark from '../../../public/images/ter-hurne/logos/ibu-mark.png';
import talcusan from '../../../public/images/ter-hurne/logos/talcusan.png';
import badgeEvo from '../../../public/images/ter-hurne/logos/hywood-badge-evo-protec.png';
import badgeOlio from '../../../public/images/ter-hurne/logos/hywood-badge-olio-protec.png';
import badgeWoodPowder from '../../../public/images/ter-hurne/logos/hywood-badge-wood-powder.png';
import badgeAquaSeal from '../../../public/images/ter-hurne/logos/hywood-badge-aqua-seal.png';

import renderParquet from '../../../public/images/ter-hurne/renders/parquet-naturholz.png';
import renderHywood from '../../../public/images/ter-hurne/renders/hywood.png';
import renderDurecoSilent from '../../../public/images/ter-hurne/renders/dureco-silent.png';
import renderDurecoStrong from '../../../public/images/ter-hurne/renders/dureco-strong.png';
import renderSoyaPro from '../../../public/images/ter-hurne/renders/soya-pro.png';
import renderSoyaComfort from '../../../public/images/ter-hurne/renders/soya-comfort.png';
import renderSoyaPerform from '../../../public/images/ter-hurne/renders/soya-perform.png';
import renderSoyaSolid from '../../../public/images/ter-hurne/renders/soya-solid.png';
import renderAvataraPerform from '../../../public/images/ter-hurne/renders/avatara-perform.png';

import warranty30 from '../../../public/images/ter-hurne/pictograms/warranty-30-years-domestic.png';
import warranty20 from '../../../public/images/ter-hurne/pictograms/warranty-20-years-domestic.png';
import warrantyLifetime from '../../../public/images/ter-hurne/pictograms/warranty-lifetime-domestic.png';
import clickItEasy from '../../../public/images/ter-hurne/pictograms/click-it-easy.png';
import clickItEasyPro from '../../../public/images/ter-hurne/pictograms/click-it-easy-pro.png';
import clickItEasyHb from '../../../public/images/ter-hurne/pictograms/click-it-easy-hb.png';
import lockItEasy from '../../../public/images/ter-hurne/pictograms/lock-it-easy.png';
import herringbone from '../../../public/images/ter-hurne/pictograms/tongue-and-groove-herringbone.png';
import underfloorHeating from '../../../public/images/ter-hurne/pictograms/underfloor-heating.png';
import swellProtected from '../../../public/images/ter-hurne/pictograms/swell-protected.png';
import robust from '../../../public/images/ter-hurne/pictograms/robust.png';
import waterResistant48h from '../../../public/images/ter-hurne/pictograms/water-resistant-48h.png';
import smartConnect from '../../../public/images/ter-hurne/pictograms/smart-connect-pro-aqua.png';
import usage23 from '../../../public/images/ter-hurne/pictograms/usage-class-23.png';
import usage32 from '../../../public/images/ter-hurne/pictograms/usage-class-32.png';
import usage33 from '../../../public/images/ter-hurne/pictograms/usage-class-33.png';
import usage34 from '../../../public/images/ter-hurne/pictograms/usage-class-34.png';
import usage42 from '../../../public/images/ter-hurne/pictograms/usage-class-42.png';
import antiStatic from '../../../public/images/ter-hurne/pictograms/anti-static.png';
import glueDownOptional from '../../../public/images/ter-hurne/pictograms/glue-down-optional.png';
import glueDown from '../../../public/images/ter-hurne/pictograms/glue-down.png';
import suitableForBathrooms from '../../../public/images/ter-hurne/pictograms/suitable-for-bathrooms.png';
import antiSlipR10 from '../../../public/images/ter-hurne/pictograms/anti-slip-r10.png';
import quiet from '../../../public/images/ter-hurne/pictograms/quiet.png';

/** Keys are the file names; the same key is the alt-text key in messages (`certificatesPage.logos.*`, `.pictograms.*`). */
export const logoFiles = {
    'emission-a-plus': emissionAPlus,
    pefc,
    'epd-ibu': epdIbu,
    'blue-angel-uz176': blueAngel,
    fsc,
    'eco-institut-parquet': ecoInstitutParquet,
    'eco-institut-hywood': ecoInstitutHywood,
    'eco-institut-dureco-iko': ecoInstitutDureco,
    'real-wood': realWood,
    carb2,
    'made-in-germany': madeInGermany,
    'plastic-free-100': plasticFree,
    'water-stop-48h': waterStop48h,
    'greenguard-gold': greenguardGold,
    hpd,
    'indoor-air-comfort-gold': indoorAirComfortGold,
    'phthalate-free-soya': phthalateFree,
    'scs-verified-epd': scsVerifiedEpd,
    'scs-verified-hpd': scsVerifiedHpd,
    'ul-certified-epd': ulCertifiedEpd,
    'ibu-mark': ibuMark,
    talcusan,
    'hywood-badge-evo-protec': badgeEvo,
    'hywood-badge-olio-protec': badgeOlio,
    'hywood-badge-wood-powder': badgeWoodPowder,
    'hywood-badge-aqua-seal': badgeAquaSeal,
} as const satisfies Record<string, StaticImageData>;
export type LogoKey = keyof typeof logoFiles;

export const renderFiles = {
    parquet: renderParquet,
    hywood: renderHywood,
    durecoSilent: renderDurecoSilent,
    durecoStrong: renderDurecoStrong,
    soyaPro: renderSoyaPro,
    soyaComfort: renderSoyaComfort,
    soyaPerform: renderSoyaPerform,
    soyaSolid: renderSoyaSolid,
    avataraPerform: renderAvataraPerform,
} as const satisfies Record<string, StaticImageData>;

export const pictogramFiles = {
    'warranty-30-years-domestic': warranty30,
    'warranty-20-years-domestic': warranty20,
    'warranty-lifetime-domestic': warrantyLifetime,
    'click-it-easy': clickItEasy,
    'click-it-easy-pro': clickItEasyPro,
    'click-it-easy-hb': clickItEasyHb,
    'lock-it-easy': lockItEasy,
    'tongue-and-groove-herringbone': herringbone,
    'underfloor-heating': underfloorHeating,
    'swell-protected': swellProtected,
    robust,
    'water-resistant-48h': waterResistant48h,
    'smart-connect-pro-aqua': smartConnect,
    'usage-class-23': usage23,
    'usage-class-32': usage32,
    'usage-class-33': usage33,
    'usage-class-34': usage34,
    'usage-class-42': usage42,
    'anti-static': antiStatic,
    'glue-down-optional': glueDownOptional,
    'glue-down': glueDown,
    'suitable-for-bathrooms': suitableForBathrooms,
    'anti-slip-r10': antiSlipR10,
    quiet,
} as const satisfies Record<string, StaticImageData>;
export type PictogramKey = keyof typeof pictogramFiles;
