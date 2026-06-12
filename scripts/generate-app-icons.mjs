/**
 * Dreampedia 앱 아이콘·스플래시 PNG 생성
 * 실행: node scripts/generate-app-icons.mjs
 */
import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "../assets/images");

const COLORS = {
  primary: "#7C6CF6",
  primaryDark: "#5B4BD4",
  heroStart: "#1E1B4B",
  heroEnd: "#0F172A",
  glow: "#A78BFA",
  white: "#FFFFFF",
  star: "#C4B5FD",
};

/** 달 + 별 + 책 실루엣 */
function symbolGroup(color = COLORS.white) {
  return `
      <path d="M-120 40 L0 -20 L120 40 L120 100 L0 40 L-120 100 Z" fill="${color}" opacity="0.92"/>
      <path d="M0 -20 L0 40" stroke="${COLORS.primaryDark}" stroke-width="6" opacity="0.35"/>
      <circle cx="0" cy="-130" r="88" fill="${color}"/>
      <circle cx="42" cy="-148" r="72" fill="${COLORS.primaryDark}" opacity="0.85"/>
      <text x="-95" y="-175" font-size="42" fill="${COLORS.star}">✦</text>
      <text x="78" y="-95" font-size="28" fill="${COLORS.star}" opacity="0.85">✧</text>
      <text x="110" y="-200" font-size="22" fill="${COLORS.star}" opacity="0.6">✦</text>
  `;
}

function symbolSvg(cx, cy, scale, color = COLORS.white) {
  return `<g transform="translate(${cx}, ${cy}) scale(${scale})">${symbolGroup(color)}</g>`;
}

function fullIconSvg() {
  return `<svg width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${COLORS.heroStart}"/>
        <stop offset="100%" stop-color="${COLORS.heroEnd}"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="40%" r="55%">
        <stop offset="0%" stop-color="${COLORS.primary}" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="${COLORS.heroEnd}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1024" height="1024" rx="224" fill="url(#bg)"/>
    <rect width="1024" height="1024" rx="224" fill="url(#glow)"/>
    ${symbolSvg(512, 520, 1.05)}
  </svg>`;
}

function foregroundSvg() {
  return `<svg width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
    ${symbolSvg(512, 512, 0.92)}
  </svg>`;
}

function backgroundSvg() {
  return `<svg width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${COLORS.primaryDark}"/>
        <stop offset="50%" stop-color="${COLORS.primary}"/>
        <stop offset="100%" stop-color="${COLORS.heroStart}"/>
      </linearGradient>
    </defs>
    <rect width="1024" height="1024" fill="url(#bg)"/>
  </svg>`;
}

function monochromeSvg() {
  return `<svg width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
    ${symbolSvg(512, 512, 0.92, "#000000")}
  </svg>`;
}

function splashIconSvg() {
  return `<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="ring" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${COLORS.primary}" stop-opacity="0.4"/>
        <stop offset="100%" stop-color="${COLORS.primary}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="256" cy="256" r="230" fill="url(#ring)"/>
    ${symbolSvg(256, 268, 0.48)}
  </svg>`;
}

async function writeSvgPng(svg, path, size) {
  const buf = Buffer.from(svg);
  let pipeline = sharp(buf, { density: 300 });
  if (size) pipeline = pipeline.resize(size, size);
  await pipeline.png().toFile(path);
}

async function main() {
  await mkdir(OUT, { recursive: true });

  await writeSvgPng(fullIconSvg(), join(OUT, "icon.png"), 1024);
  await writeSvgPng(foregroundSvg(), join(OUT, "android-icon-foreground.png"), 1024);
  await writeSvgPng(backgroundSvg(), join(OUT, "android-icon-background.png"), 1024);
  await writeSvgPng(monochromeSvg(), join(OUT, "android-icon-monochrome.png"), 1024);
  await writeSvgPng(splashIconSvg(), join(OUT, "splash-icon.png"), 512);
  await writeSvgPng(fullIconSvg(), join(OUT, "favicon.png"), 192);
  await writeSvgPng(fullIconSvg(), join(OUT, "play-store-icon.png"), 512);

  console.log("Generated app icons in assets/images/");
  console.log("  icon.png (1024)");
  console.log("  android-icon-foreground.png");
  console.log("  android-icon-background.png");
  console.log("  android-icon-monochrome.png");
  console.log("  splash-icon.png (512)");
  console.log("  favicon.png (192)");
  console.log("  play-store-icon.png (512) — Play Console 업로드용");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
