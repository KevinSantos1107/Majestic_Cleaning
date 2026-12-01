import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");

const ROUTES = [
  { url: "/", outFile: "index.html", indexable: true },
  { url: "/about-us", outFile: "about-us.html", indexable: true },
  { url: "/services", outFile: "services.html", indexable: true },
  { url: "/services/carpet-cleaning", outFile: "services/carpet-cleaning.html", indexable: true },
  {
    url: "/services/upholstery-cleaning",
    outFile: "services/upholstery-cleaning.html",
    indexable: true,
  },
  {
    url: "/services/regular-house-cleaning",
    outFile: "services/regular-house-cleaning.html",
    indexable: true,
  },
  { url: "/services/deep-cleaning", outFile: "services/deep-cleaning.html", indexable: true },
  {
    url: "/services/move-in-move-out-cleaning",
    outFile: "services/move-in-move-out-cleaning.html",
    indexable: true,
  },
  {
    url: "/services/post-construction-cleaning",
    outFile: "services/post-construction-cleaning.html",
    indexable: true,
  },
  {
    url: "/services/commercial-cleaning",
    outFile: "services/commercial-cleaning.html",
    indexable: true,
  },
  { url: "/areas-we-serve", outFile: "areas-we-serve.html", indexable: true },
  { url: "/our-work", outFile: "our-work.html", indexable: true },
  { url: "/reviews", outFile: "reviews.html", indexable: true },
  { url: "/faq", outFile: "faq.html", indexable: true },
  { url: "/contact", outFile: "contact.html", indexable: true },
  { url: "/privacy-policy", outFile: "privacy-policy.html", indexable: false },
  { url: "/terms", outFile: "terms.html", indexable: false },
  { url: "/404", outFile: "404.html", indexable: false },
];

function escapeAttr(val) {
  return String(val)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildHeadTags(head) {
  if (!head) return "";
  const siteUrl = (process.env.VITE_SITE_URL || "https://majesticcleaningatl.com").replace(
    /\/+$/,
    "",
  );
  const cleanPath = head.path === "/" ? "/" : head.path.replace(/\/+$/, "");
  const url = `${siteUrl}${cleanPath}`;
  const ogImage = `${siteUrl}/images/og-majestic.jpg`;

  const tags = [
    `<meta property="og:title" content="${escapeAttr(head.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(head.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(url)}" />`,
    `<meta property="og:image" content="${escapeAttr(ogImage)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`,
    `<link rel="canonical" href="${escapeAttr(url)}" />`,
  ];

  if (head.noindex) {
    tags.push(`<meta name="robots" content="noindex, nofollow" />`);
  }

  for (const schema of head.schemas || []) {
    tags.push(
      `<script type="application/ld+json" data-majestic-ld="true">${JSON.stringify(schema)}</script>`,
    );
  }

  return tags.join("\n    ");
}

async function run() {
  const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
  const serverEntryUrl = pathToFileURL(path.join(ssrDir, "entry-server.js")).href;
  const { render } = await import(serverEntryUrl);

  for (const route of ROUTES) {
    const { html, head } = render(route.url);
    let page = template.replace("<!--ssr-outlet-->", () => html);

    if (head) {
      page = page.replace(
        /<title>[\s\S]*?<\/title>/,
        () => `<title>${escapeAttr(head.title)}</title>`,
      );
      page = page.replace(
        /<meta\s+name="description"[\s\S]*?\/>/,
        () => `<meta name="description" content="${escapeAttr(head.description)}" />`,
      );
      page = page.replace("<!--ssr-head-->", () => buildHeadTags(head));
    } else {
      page = page.replace("<!--ssr-head-->", "");
    }

    const outPath = path.join(distDir, route.outFile);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, page, "utf8");
    console.log(`Pre-rendered ${route.url} -> dist/${route.outFile}`);
  }

  const siteBase = (process.env.VITE_SITE_URL || "https://majesticcleaningatl.com").replace(
    /\/+$/,
    "",
  );
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...ROUTES.filter((r) => r.indexable).map((r) => `  <url><loc>${siteBase}${r.url}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n");
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log("Static HTML pre-rendering complete.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
