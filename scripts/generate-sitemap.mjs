import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const SITE_URL = 'https://rajsocialbox.online';
const today = new Date().toISOString().slice(0, 10);

function extractSlugs(filePath, keyName) {
  const txt = fs.readFileSync(filePath, 'utf8');
  const slugs = new Set();
  const re = new RegExp(`${keyName}\\s*:\\s*'([^']+)'`, 'g');
  let m;
  while ((m = re.exec(txt)) !== null) {
    slugs.add(m[1]);
  }
  return Array.from(slugs);
}

const categories = extractSlugs(path.join(rootDir, 'src/data/categories.ts'), 'slug');

const guideSlugs = Array.from(
  new Set([
    ...extractSlugs(path.join(rootDir, 'src/data/articlesPart1.ts'), 'slug'),
    ...extractSlugs(path.join(rootDir, 'src/data/articlesPart2.ts'), 'slug'),
  ])
);

// Parse tools and exclude any tool explicitly marked status: 'draft'
function extractPublishedToolSlugs(filePath) {
  const txt = fs.readFileSync(filePath, 'utf8');
  const blocks = txt.split(/\n  \{\s*\n\s*id:/g).slice(1);
  const slugs = [];
  for (const block of blocks) {
    if (/status\s*:\s*'draft'/.test(block)) continue;
    const match = block.match(/slug\s*:\s*'([^']+)'/);
    if (match) slugs.push(match[1]);
  }
  return slugs;
}

const taxonomyTxt = fs.readFileSync(path.join(rootDir, 'src/data/toolTaxonomy.ts'), 'utf8');
const draftTaxonomySlugs = new Set();
for (const m of taxonomyTxt.matchAll(/'([^']+)'\s*:\s*\{[^}]*status\s*:\s*'draft'/g)) {
  draftTaxonomySlugs.add(m[1]);
}

const existingToolSlugs = extractPublishedToolSlugs(path.join(rootDir, 'src/data/tools.ts')).filter(
  (s) => !draftTaxonomySlugs.has(s)
);
const newToolSlugs = extractPublishedToolSlugs(path.join(rootDir, 'src/data/newTools.ts'));
const toolSlugs = Array.from(new Set([...existingToolSlugs, ...newToolSlugs]));

const staticPages = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/tools', priority: '0.9', changefreq: 'weekly' },
  { path: '/categories', priority: '0.8', changefreq: 'weekly' },
  { path: '/guides', priority: '0.8', changefreq: 'weekly' },
  { path: '/about', priority: '0.7', changefreq: 'monthly' },
  { path: '/about-founder', priority: '0.8', changefreq: 'monthly' },
  { path: '/contact', priority: '0.5', changefreq: 'monthly' },
  { path: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms-and-conditions', priority: '0.3', changefreq: 'yearly' },
  { path: '/disclaimer', priority: '0.3', changefreq: 'yearly' },
];

const entries = [
  ...staticPages,
  ...categories.map((slug) => ({ path: `/category/${slug}`, priority: '0.8', changefreq: 'weekly' })),
  ...toolSlugs.map((slug) => ({ path: `/${slug}`, priority: '0.9', changefreq: 'monthly' })),
  ...guideSlugs.map((slug) => ({ path: `/guides/${slug}`, priority: '0.7', changefreq: 'monthly' })),
];

// Deduplicate strictly
const seen = new Set();
const uniqueEntries = entries.filter((e) => {
  if (seen.has(e.path)) return false;
  seen.add(e.path);
  return true;
});

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueEntries
  .map(
    (entry) => `  <url>
    <loc>${SITE_URL}${entry.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const publicOut = path.join(rootDir, 'public/sitemap.xml');
fs.mkdirSync(path.dirname(publicOut), { recursive: true });
fs.writeFileSync(publicOut, xml, 'utf8');

const distDir = path.join(rootDir, 'dist');
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf8');
}

console.log(
  `Generated sitemap.xml with ${uniqueEntries.length} unique URLs (${categories.length} categories, ${toolSlugs.length} published tools, ${guideSlugs.length} guides, ${staticPages.length} core pages).`
);
