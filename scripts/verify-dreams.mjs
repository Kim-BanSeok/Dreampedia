import { readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));

// Dynamic import won't work easily for TS - parse file instead
const file = readFileSync(join(__dirname, "..", "data", "dreams.ts"), "utf8");
const idMatches = file.match(/id: \d+/g) ?? [];
console.log("Total dreams:", idMatches.length);

const seo = [
  "돼지",
  "뱀",
  "강아지",
  "고양이",
  "돈",
  "불",
  "바다",
  "시험",
  "학교",
  "결혼",
  "장례",
  "아기",
  "연예인",
  "자동차",
  "비행기",
  "머리카락",
  "이빨",
  "피",
  "금",
  "지갑",
  "오줌",
  "똥",
  "벌레",
];

for (const kw of seo) {
  const found = file.includes(kw);
  console.log(found ? "OK" : "MISSING", kw);
}

const contentLens = [...file.matchAll(/content:\n\s*"([^"]*(?:\\.[^"]*)*)"/g)].map((m) =>
  m[1].replace(/\\n/g, "\n").length
);
console.log("Min content chars:", Math.min(...contentLens));
console.log("Avg content chars:", Math.round(contentLens.reduce((a, b) => a + b, 0) / contentLens.length));

const adviceLens = [...file.matchAll(/advice: "([^"]*(?:\\.[^"]*)*)"/g)].map((m) => m[1].length);
console.log("Min advice chars:", Math.min(...adviceLens));

const popular = (file.match(/isPopular: true/g) ?? []).length;
console.log("Popular count:", popular);
