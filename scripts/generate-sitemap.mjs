import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const publicDir = join(root, "public");

function getSiteUrl() {
  if (process.env.SITE_URL) return process.env.SITE_URL;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "https://dreampedia.vercel.app";
}

const SITE_URL = getSiteUrl().replace(/\/$/, "");

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function urlEntry(loc, priority, changefreq) {
  return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

const dreamsFile = readFileSync(join(root, "data", "dreams.ts"), "utf8");
const slugs = [...dreamsFile.matchAll(/slug: "([^"]+)"/g)].map((match) => match[1]);

const categoriesFile = readFileSync(join(root, "data", "categories.ts"), "utf8");
const categoryNames = [...categoriesFile.matchAll(/name: "([^"]+)"/g)].map((match) => match[1]);

const staticPages = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/dreams", priority: "0.9", changefreq: "weekly" },
  { path: "/categories", priority: "0.8", changefreq: "monthly" },
  { path: "/privacy", priority: "0.3", changefreq: "yearly" },
  { path: "/legal", priority: "0.3", changefreq: "yearly" },
];

const urls = [
  ...staticPages.map((page) =>
    urlEntry(`${SITE_URL}${page.path}`, page.priority, page.changefreq)
  ),
  ...slugs.map((slug) => urlEntry(`${SITE_URL}/dream/${slug}`, "0.7", "monthly")),
  ...categoryNames.map((name) =>
    urlEntry(`${SITE_URL}/category/${name}`, "0.6", "monthly")
  ),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

mkdirSync(publicDir, { recursive: true });
writeFileSync(join(publicDir, "sitemap.xml"), sitemap, "utf8");
writeFileSync(join(publicDir, "robots.txt"), robots, "utf8");

console.log(`Generated public/sitemap.xml (${urls.length} URLs)`);
console.log(`Generated public/robots.txt`);
console.log(`Site URL: ${SITE_URL}`);
