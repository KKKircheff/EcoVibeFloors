/**
 * Builds the "layers of the floor" gallery images: Ter Hürne render + layer names + thin lines.
 * Run after a change of the layer names: node utils/layer-images/make-layer-images.cjs [key]
 * The names come from messages (`certificatesPage.structures.lines`), so the site and the images say the same.
 * Text is drawn here, not by an image model: Cyrillic stays exact and BG/EN share one picture.
 * Which product gets which image: lib/products/layerImage.ts
 */
const { chromium } = require('playwright');
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '../..');
const OUT = path.join(ROOT, 'public/images/ter-hurne/layers');
const SOURCES = process.env.LAYER_SOURCES || path.join(__dirname, 'sources');
const W = 2400;
const H = 1800;
const SCALE = 1451 / 626; // render pixel -> canvas pixel

// Avatara has no block on /certificates; names and numbers from the Ter Hürne floor price list, page 54.
// Pro has the same layers as Perform, without the last one (insulation).
const AVATARA_NUMBERS = ['1a', '1b', '2', '3', '4', '5'];
const AVATARA = {
    bg: ['Супер матова повърхност', 'Еластичен слой', 'Дигитален печат HD', 'Изравняващ грунд', 'Основа Talcusan®', 'Изолация SoftSense'],
    en: ['Super-matt surface', 'Elastic layer', 'HD digital print', 'Levelling primer', 'Talcusan® baseboard', 'SoftSense insulation'],
};

// size = original render size; dots = [x, y] in render pixels, same order as the layer names;
// shift = moves the names up or down when a line would cross another dot.
const LINES = {
    parquet: { file: 'parquet-naturholz', size: [586, 440], dots: [[125, 75], [262, 110], [150, 178], [190, 240], [200, 345]] },
    hywood: { file: 'hywood', size: [626, 468], shift: -45, dots: [[129, 78], [276, 108], [125, 170], [240, 227], [175, 256], [88, 270], [142, 317], [142, 367]] },
    durecoSilent: { file: 'dureco-silent', size: [626, 468], dots: [[170, 80], [170, 185], [190, 248], [86, 267], [220, 345]] },
    durecoStrong: { file: 'dureco-strong', size: [626, 468], dots: [[170, 80], [175, 185], [190, 248], [88, 272], [215, 345]] },
    soyaPro: { file: 'soya-pro', size: [626, 467], shift: -70, dots: [[180, 60], [128, 115], [170, 183], [190, 245]] },
    soyaComfort: { file: 'soya-comfort', size: [626, 468], shift: -50, dots: [[180, 60], [128, 115], [170, 185], [265, 234], [180, 262], [200, 340]] },
    soyaPerform: { file: 'soya-perform', size: [626, 467], dots: [[180, 60], [128, 115], [170, 183], [265, 233], [180, 262], [170, 320], [170, 385]] },
    soyaSolid: { file: 'soya-solid', size: [626, 468], dots: [[180, 60], [128, 115], [170, 183], [190, 252], [195, 340]] },
    avataraPerform: { file: 'avatara-perform', size: [662, 467], shift: -50, dots: [[210, 63], [131, 113], [441, 189], [221, 247], [175, 275], [252, 368]] },
    avataraPro: { file: 'avatara-pro', size: [626, 468], shift: -100, dots: [[200, 60], [124, 112], [370, 232], [225, 245], [190, 278]] },
};
// The herringbone planks have another click joint than the long planks.
LINES.hywoodHerringbone = { ...LINES.hywood, names: 'hywood', replace: ['CLICKitEASY Pro', 'CLICKitEASY HB'] };

// Shorter names for the image: every name fits on one row (founder's choice). Missing here = name from messages.
const SHORT = {
    bg: {
        'Декоративен слой от истинско дърво': 'Слой истинско дърво',
        'Профил Aqua Seal "CLICKitEASY Pro"': 'Сглобка CLICKitEASY Pro',
        'Стабилизиращ слой от дърво': 'Стабилизиращ слой',
        'Горен слой от истинско дърво': 'Слой истинско дърво',
        'Среден слой от естествена дървесина': 'Дървена сърцевина',
        'Износоустойчив слой с релеф': 'Износоустойчив слой',
        'Вградена коркова изолация': 'Коркова изолация',
        'Вградена IXPE изолация': 'IXPE изолация',
    },
    en: {
        'Aqua Seal "CLICKitEASY Pro" profile': 'CLICKitEASY Pro joint',
        'Integrated cork insulation': 'Cork insulation',
        'Integrated IXPE insulation': 'IXPE insulation',
    },
};

const slug = (key) => key.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());

function layerNames(key, locale) {
    const line = LINES[key];
    if (key.startsWith('avatara')) {
        return AVATARA[locale].slice(0, line.dots.length).map((title, i) => ({ n: AVATARA_NUMBERS[i], title }));
    }
    const messages = JSON.parse(fs.readFileSync(path.join(ROOT, `messages/${locale}.json`), 'utf8'));
    return messages.certificatesPage.structures.lines[line.names ?? key].layers.map(({ n, title }) => {
        const short = SHORT[locale][title] ?? title;
        return { n, title: line.replace ? short.replace(...line.replace) : short };
    });
}

function page(key, locale, picture) {
    const { size, dots, shift = 0 } = LINES[key];
    const layers = layerNames(key, locale);
    if (layers.length !== dots.length) throw new Error(`${key} ${locale}: ${layers.length} names, ${dots.length} dots`);
    const w = size[0] * SCALE;
    const h = size[1] * SCALE;
    const left = W - w;
    const top = (H - h) / 2;
    const pitch = Math.min(165, 1060 / (layers.length - 1));
    const points = dots.map(([x, y], i) => ({
        x: left + x * SCALE,
        y: top + y * SCALE,
        row: H / 2 + shift + (i - (layers.length - 1) / 2) * pitch,
    }));
    const html = `<meta charset="utf8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600&display=block">
<style>*{box-sizing:border-box;margin:0}body{width:${W}px;height:${H}px;background:#fff;font-family:Montserrat;color:#38363f;position:relative;overflow:hidden}
img{position:absolute;left:${left}px;top:${top}px;width:${w}px;height:${h}px}svg{position:absolute;inset:0}
.r{position:absolute;left:100px;display:flex;gap:32px;align-items:center;transform:translateY(-50%)}
.n{width:68px;height:68px;border-radius:50%;background:#8d6d7f;color:#fff;font-weight:600;font-size:33px;display:flex;align-items:center;justify-content:center;flex:none}
.t{font-size:43px;line-height:1.22;font-weight:500;white-space:nowrap}</style>
<img src="${picture}"><svg width="${W}" height="${H}"></svg>
${layers.map((l, i) => `<div class="r" style="top:${points[i].row}px"><div class="n">${l.n}</div><div class="t"><span>${l.title}</span></div></div>`).join('')}`;
    return { html, points };
}

async function drawLines(tab, points) {
    return tab.evaluate((pts) => {
        const spans = [...document.querySelectorAll('.t span')];
        const paths = pts.map(({ x, y, row }, i) => {
            const from = spans[i].getBoundingClientRect().right + 30;
            return [[from, row], [Math.max(from + 30, x - Math.abs(y - row)), row], [x, y]];
        });
        document.querySelector('svg').innerHTML = paths
            .map((p, i) => `<polyline points="${p.join(' ')}" fill="none" stroke="#fff" stroke-width="8" opacity="0.65"/><polyline points="${p.join(' ')}" fill="none" stroke="#8d6d7f" stroke-width="3.5"/><circle cx="${pts[i].x}" cy="${pts[i].y}" r="11" fill="#8d6d7f" stroke="#fff" stroke-width="3"/>`)
            .join('');
        // A line that touches the dot of another layer is misleading: report it.
        const distance = ([ax, ay], [bx, by], p) => {
            const t = Math.max(0, Math.min(1, ((p.x - ax) * (bx - ax) + (p.y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2 || 1)));
            return Math.hypot(p.x - ax - t * (bx - ax), p.y - ay - t * (by - ay));
        };
        const warnings = [];
        paths.forEach((p, i) => pts.forEach((dot, j) => {
            if (i !== j && Math.min(distance(p[0], p[1], dot), distance(p[1], p[2], dot)) < 20) warnings.push(`line ${i + 1} touches dot ${j + 1}`);
        }));
        spans.forEach((span) => span.getBoundingClientRect().width > 640 && warnings.push(`name too long: ${span.textContent}`));
        return warnings;
    }, points);
}

(async () => {
    const only = process.argv[2];
    fs.mkdirSync(OUT, { recursive: true });
    const browser = await chromium.launch();
    let failed = false;
    for (const key of Object.keys(LINES).filter((k) => !only || k === only)) {
        const source = await sharp(path.join(SOURCES, `${LINES[key].file}.webp`)).toBuffer();
        const picture = `data:image/webp;base64,${source.toString('base64')}`;
        await Promise.all(['bg', 'en'].map(async (locale) => {
            const tab = await browser.newPage({ viewport: { width: W, height: H } });
            const { html, points } = page(key, locale, picture);
            await tab.setContent(html, { waitUntil: 'networkidle' });
            await tab.evaluate(() => document.fonts.ready);
            const warnings = await drawLines(tab, points);
            if (warnings.length) failed = true;
            await sharp(await tab.screenshot()).webp({ quality: 92 }).toFile(path.join(OUT, `${slug(key)}-${locale}.webp`));
            console.log(key, locale, warnings.length ? warnings.join('; ') : 'ok');
            await tab.close();
        }));
    }
    await browser.close();
    process.exit(failed ? 1 : 0);
})();
