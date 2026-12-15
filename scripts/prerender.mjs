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

function escapeXml(val) {
  return String(val)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildHeadTags(head, siteUrl) {
  if (!head) return "";
  const cleanPath = head.path === "/" ? "/" : head.path.replace(/\/+$/, "");
  const url = `${siteUrl}${cleanPath}`;
  const ogImage = `${siteUrl}/images/og-majestic.jpg`;

  const ogAlt =
    "Majestic Cleaning Services — Carpet, Upholstery, Home & Commercial Cleaning in Atlanta, GA";
  const tags = [
    `<meta property="og:title" content="${escapeXml(head.title)}" />`,
    `<meta property="og:description" content="${escapeXml(head.description)}" />`,
    `<meta property="og:url" content="${escapeXml(url)}" />`,
    `<meta property="og:image" content="${escapeXml(ogImage)}" />`,
    `<meta property="og:image:secure_url" content="${escapeXml(ogImage)}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeXml(ogAlt)}" />`,
    `<meta name="twitter:title" content="${escapeXml(head.title)}" />`,
    `<meta name="twitter:description" content="${escapeXml(head.description)}" />`,
    `<meta name="twitter:image" content="${escapeXml(ogImage)}" />`,
    `<meta name="twitter:image:alt" content="${escapeXml(ogAlt)}" />`,
    `<link rel="canonical" href="${escapeXml(url)}" />`,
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

function collectServiceImages(service) {
  const seen = new Set();
  const images = [];
  const push = (src, caption) => {
    if (!src || seen.has(src)) return;
    seen.add(src);
    images.push({ src, caption });
  };

  push(service.image, `${service.name} in Atlanta, GA — Majestic Cleaning Services`);
  push(service.beforeImage, service.beforeAlt || `${service.name} before cleaning`);
  push(service.afterImage, service.afterAlt || `${service.name} after cleaning`);
  for (const item of service.gallery || []) {
    push(item.src, item.alt);
  }

  return images;
}

function getRouteImages(routeUrl, services, servicesBySlug) {
  if (routeUrl.startsWith("/services/")) {
    const slug = routeUrl.slice("/services/".length);
    const service = servicesBySlug.get(slug);
    return service ? collectServiceImages(service) : [];
  }

  if (routeUrl === "/our-work") {
    const seen = new Set();
    const images = [];
    const push = (src, caption) => {
      if (!src || seen.has(src)) return;
      seen.add(src);
      images.push({ src, caption });
    };
    const featured = servicesBySlug.get("post-construction-cleaning") || services[0];
    if (featured) {
      push(featured.beforeImage, featured.beforeAlt || `${featured.name} before cleaning`);
      push(featured.afterImage, featured.afterAlt || `${featured.name} after cleaning`);
    }
    for (const s of services) {
      const previewSrc = s.gallery?.[0]?.src || s.afterImage || s.image;
      const previewCaption = s.gallery?.[0]?.alt || s.name;
      push(previewSrc, previewCaption);
    }
    return images;
  }

  return [];
}

function buildSitemapXml(routes, siteBase, services, buildTimestamp) {
  const servicesBySlug = new Map(services.map((s) => [s.slug, s]));
  const urlEntries = routes
    .filter((r) => r.indexable)
    .map((r) => {
      const service = r.url.startsWith("/services/")
        ? servicesBySlug.get(r.url.slice("/services/".length))
        : undefined;
      const lastmod = service?.updatedAt || buildTimestamp;
      const images = getRouteImages(r.url, services, servicesBySlug);

      const lines = [
        `  <url>`,
        `    <loc>${escapeXml(`${siteBase}${r.url}`)}</loc>`,
        `    <lastmod>${escapeXml(lastmod)}</lastmod>`,
        ...images.flatMap((img) => [
          `    <image:image>`,
          `      <image:loc>${escapeXml(`${siteBase}${img.src}`)}</image:loc>`,
          `      <image:caption>${escapeXml(img.caption)}</image:caption>`,
          `    </image:image>`,
        ]),
        `  </url>`,
      ];
      return lines.join("\n");
    });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urlEntries,
    "</urlset>",
    "",
  ].join("\n");
}

function buildRobotsTxt(siteBase) {
  return [
    "# Allow search engines and AI crawlers (GEO/AEO visibility)",
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "",
    `Sitemap: ${siteBase}/sitemap.xml`,
    "",
  ].join("\n");
}

function resolveSiteBase(getSiteUrl) {
  if (process.env.VITE_SITE_URL) {
    return process.env.VITE_SITE_URL.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`.replace(/\/+$/, "");
  }
  return getSiteUrl().replace(/\/+$/, "");
}

async function run() {
  const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
  const serverEntryUrl = pathToFileURL(path.join(ssrDir, "entry-server.js")).href;
  const { render, getSiteUrl, services } = await import(serverEntryUrl);

  const siteBase = resolveSiteBase(getSiteUrl);

  for (const route of ROUTES) {
    const { html, head } = render(route.url);
    let page = template.replace("<!--ssr-outlet-->", () => html);

    if (head) {
      page = page.replace(
        /<title>[\s\S]*?<\/title>/,
        () => `<title>${escapeXml(head.title)}</title>`,
      );
      page = page.replace(
        /<meta\s+name="description"[\s\S]*?\/>/,
        () => `<meta name="description" content="${escapeXml(head.description)}" />`,
      );
      page = page.replace("<!--ssr-head-->", () => buildHeadTags(head, siteBase));
    } else {
      page = page.replace("<!--ssr-head-->", "");
    }

    const outPath = path.join(distDir, route.outFile);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, page, "utf8");
    console.log(`Pre-rendered ${route.url} -> dist/${route.outFile}`);
  }

  const buildTimestamp = new Date().toISOString();
  fs.writeFileSync(
    path.join(distDir, "sitemap.xml"),
    buildSitemapXml(ROUTES, siteBase, services, buildTimestamp),
    "utf8",
  );
  fs.writeFileSync(path.join(distDir, "robots.txt"), buildRobotsTxt(siteBase), "utf8");

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log("Static HTML pre-rendering complete.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
