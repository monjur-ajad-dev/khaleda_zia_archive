// scripts/generate-gallery-placeholders.mjs
//
// গ্যালারির যেসব এন্ট্রিতে এখনো মূল আলোকচিত্র নেই (`isPlaceholder: true`), সেগুলোর জন্য
// প্রতিটি এন্ট্রির নিজস্ব তথ্য দিয়ে আলাদা আলাদা প্রতীকী চিত্র (SVG) তৈরি করে।
//
// চালানোর নিয়ম:  node scripts/generate-gallery-placeholders.mjs
//
// গুরুত্বপূর্ণ: এই ছবিগুলো ঐতিহাসিক আলোকচিত্র নয় — প্রতিটির গায়ে স্পষ্টভাবে
// 'প্রতীকী চিত্র' লেখা থাকে, যাতে কেউ এগুলোকে প্রামাণ্য ছবি হিসেবে ভুল না করে।

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mediaPath = path.join(rootDir, 'data', 'media.js');
const outputDir = path.join(rootDir, 'public', 'images', 'gallery');

// data/media.js একটি ES মডিউল, কিন্তু package.json-এ "type": "module" নেই।
// তাই ফাইলটি পড়ে data: URL হিসেবে ইমপোর্ট করা হচ্ছে (ফাইলটির নিজস্ব কোনো ইমপোর্ট নেই)।
const loadMedia = async () => {
    const source = await readFile(mediaPath, 'utf8');
    const encoded = Buffer.from(source, 'utf8').toString('base64');
    return import(`data:text/javascript;base64,${encoded}`);
};

/** ক্যাটাগরি অনুযায়ী রঙের প্যালেট — সোনালি অ্যাকসেন্ট সব জায়গায় এক রাখা হয়েছে। */
const palettes = {
    political: { from: '#0c1c4e', via: '#152a6b', to: '#050b1f' },
    historic: { from: '#221a09', via: '#3d3116', to: '#0f0b03' },
    family: { from: '#2b1330', via: '#4a2049', to: '#120714' },
    international: { from: '#052e2b', via: '#0a5049', to: '#021512' },
};
const fallbackPalette = { from: '#0f172a', via: '#1e293b', to: '#020617' };

const GOLD = '#d4af37';
const GOLD_LIGHT = '#f1d279';

const FONT_STACK =
    "'Hind Siliguri','Noto Sans Bengali','Nirmala UI','Shonar Bangla','Vrinda','Segoe UI',sans-serif";

const WIDTH = 1200;
/** মেসনরি লেআউটে বৈচিত্র্য আনতে উচ্চতা ঘুরিয়ে ফিরিয়ে ব্যবহার করা হয়। */
const HEIGHTS = [900, 1080, 840, 1000, 1180];

const escapeXml = (value) =>
    value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

/** শিরোনামকে নির্দিষ্ট দৈর্ঘ্যের লাইনে ভাগ করে। */
const wrapText = (text, maxChars) => {
    const lines = [];
    let current = '';

    for (const word of text.split(/\s+/)) {
        const candidate = current ? `${current} ${word}` : word;
        if (candidate.length > maxChars && current) {
            lines.push(current);
            current = word;
        } else {
            current = candidate;
        }
    }
    if (current) lines.push(current);

    return lines;
};

const LINE_HEIGHT = 62;
/** শিরোনামের শেষ লাইন থেকে ছবির নিচ পর্যন্ত সংরক্ষিত জায়গা (ডিভাইডার ও ফুটার লেখার জন্য)। */
const FOOTER_SPACE = 200;
/** ক্যাটাগরি চিপের নিচের প্রান্ত — এর নিচেই সাল বসে। */
const CHIP_BOTTOM = 292;

const buildSvg = (photo, categoryName, index) => {
    const palette = palettes[photo.category] ?? fallbackPalette;
    const height = HEIGHTS[index % HEIGHTS.length];

    // ৩ লাইনের বেশি হলে লাইনপ্রতি অক্ষর বাড়িয়ে ব্লকটি ছোট রাখা হয়, যাতে
    // সবচেয়ে কম উচ্চতার ছবিতেও শিরোনাম ফুটারের সাথে মিশে না যায়।
    let titleLines = wrapText(photo.title, 26);
    if (titleLines.length > 3) titleLines = wrapText(photo.title, 34);

    // প্রতিটি ছবিতে আলাদা কোণ ও অবস্থান, যাতে দুটি ছবি একরকম না দেখায়।
    const angle = 25 + ((index * 37) % 130);
    const orbCx = 240 + ((index * 213) % 720);
    const orbCy = 180 + ((index * 149) % 260);
    const uid = photo.id.replace(/[^a-z0-9]/gi, '');
    const chipWidth = Math.max(190, categoryName.length * 30 + 90);

    // লেআউটটি নিচ থেকে উপরে সাজানো: শিরোনামের শেষ লাইন সবসময় একই জায়গায় থাকে,
    // আর লাইন বাড়লে ব্লকটি উপরে বাড়ে — ফলে ফুটারের সাথে কখনো মেশে না।
    const titleTop = height - FOOTER_SPACE - (titleLines.length - 1) * LINE_HEIGHT;
    const yearBaseline = titleTop - 90;

    // সাল ও ক্যাটাগরি চিপ যেন ছুঁয়ে না যায় — জায়গা কম হলে সালের ফন্ট ছোট করা হয়।
    let yearFontSize = 86;
    if (yearBaseline - yearFontSize < CHIP_BOTTOM + 24) yearFontSize = 64;
    if (yearBaseline - yearFontSize < CHIP_BOTTOM + 12) {
        console.warn(
            `  ⚠ ${photo.id}: শিরোনাম বড় হওয়ায় সাল ও ক্যাটাগরি চিপ কাছাকাছি চলে এসেছে — শিরোনাম ছোট করুন।`
        );
    }

    const titleBlock = titleLines
        .map(
            (line, lineIndex) =>
                `    <text x="80" y="${titleTop + lineIndex * LINE_HEIGHT}" font-family="${FONT_STACK}" font-size="48" font-weight="700" fill="#ffffff">${escapeXml(line)}</text>`
        )
        .join('\n');

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${height}" viewBox="0 0 ${WIDTH} ${height}" role="img" aria-label="${escapeXml(photo.title)}">
  <title>${escapeXml(photo.title)}</title>
  <desc>প্রতীকী চিত্র — মূল আলোকচিত্র সংযোজন প্রক্রিয়াধীন।</desc>
  <defs>
    <linearGradient id="bg${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${palette.from}"/>
      <stop offset="55%" stop-color="${palette.via}"/>
      <stop offset="100%" stop-color="${palette.to}"/>
    </linearGradient>
    <linearGradient id="gold${uid}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#b8860b"/>
      <stop offset="50%" stop-color="${GOLD}"/>
      <stop offset="100%" stop-color="${GOLD_LIGHT}"/>
    </linearGradient>
    <radialGradient id="orb${uid}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${GOLD}" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="${GOLD}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="veil${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${palette.to}" stop-opacity="0"/>
      <stop offset="100%" stop-color="${palette.to}" stop-opacity="0.92"/>
    </linearGradient>
  </defs>

  <rect width="${WIDTH}" height="${height}" fill="url(#bg${uid})"/>

  <g transform="rotate(${angle} ${WIDTH / 2} ${height / 2})" opacity="0.16">
    <circle cx="${WIDTH / 2}" cy="${height / 2}" r="300" fill="none" stroke="${GOLD}" stroke-width="2"/>
    <circle cx="${WIDTH / 2}" cy="${height / 2}" r="430" fill="none" stroke="${GOLD}" stroke-width="1.5"/>
    <circle cx="${WIDTH / 2}" cy="${height / 2}" r="560" fill="none" stroke="${GOLD}" stroke-width="1"/>
    <line x1="0" y1="${height / 2}" x2="${WIDTH}" y2="${height / 2}" stroke="${GOLD}" stroke-width="1"/>
    <line x1="${WIDTH / 2}" y1="0" x2="${WIDTH / 2}" y2="${height}" stroke="${GOLD}" stroke-width="1"/>
  </g>

  <circle cx="${orbCx}" cy="${orbCy}" r="360" fill="url(#orb${uid})"/>
  <rect y="${height - 560}" width="${WIDTH}" height="560" fill="url(#veil${uid})"/>

  <text x="80" y="185" font-family="${FONT_STACK}" font-size="140" opacity="0.92">${photo.icon ?? '🏛️'}</text>

  <rect x="80" y="240" rx="26" ry="26" width="${chipWidth}" height="52" fill="${GOLD}" fill-opacity="0.16" stroke="${GOLD}" stroke-opacity="0.45"/>
  <text x="${80 + chipWidth / 2}" y="274" text-anchor="middle" font-family="${FONT_STACK}" font-size="26" font-weight="700" fill="${GOLD_LIGHT}">${escapeXml(categoryName)}</text>

  <text x="80" y="${yearBaseline}" font-family="${FONT_STACK}" font-size="${yearFontSize}" font-weight="800" fill="url(#gold${uid})">${escapeXml(photo.period ?? '')}</text>

${titleBlock}

  <line x1="80" y1="${height - 140}" x2="${WIDTH - 80}" y2="${height - 140}" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1"/>
  <text x="80" y="${height - 88}" font-family="${FONT_STACK}" font-size="26" fill="#ffffff" fill-opacity="0.55">প্রতীকী চিত্র · মূল আলোকচিত্র সংযোজন প্রক্রিয়াধীন</text>
  <text x="${WIDTH - 80}" y="${height - 88}" text-anchor="end" font-family="${FONT_STACK}" font-size="24" font-weight="700" fill="${GOLD}" letter-spacing="3">খালেদা জিয়া আর্কাইভ</text>
</svg>
`;
};

const main = async () => {
    const { photos, getCategoryName } = await loadMedia();
    const pending = photos.filter((photo) => photo.isPlaceholder);

    if (pending.length === 0) {
        console.log('সব এন্ট্রিতে মূল আলোকচিত্র আছে — কিছু তৈরি করার নেই।');
        return;
    }

    await mkdir(outputDir, { recursive: true });

    for (const [index, photo] of pending.entries()) {
        const svg = buildSvg(photo, getCategoryName(photo.category), index);
        const fileName = `${photo.id}.svg`;
        await writeFile(path.join(outputDir, fileName), svg, 'utf8');
        console.log(`✓ ${fileName}`);
    }

    console.log(`\nমোট ${pending.length}টি প্রতীকী চিত্র তৈরি হয়েছে → public/images/gallery/`);
};

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
