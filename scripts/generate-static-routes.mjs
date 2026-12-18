import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const distDir = resolve("dist");
const indexFile = resolve(distDir, "index.html");
const publicDir = resolve("public");
const siteUrl = "https://ayrondigitalsolutions.com";

const routes = [
  {
    path: "/about",
    title: "About | Best Digital Marketing Company in Vijayawada | Ayron Digital Solutions",
    description: "Ayron Digital Solutions is the best digital marketing company in Vijayawada — a full-service agency helping 200+ brands grow with SEO, branding, websites and paid campaigns.",
    keywords: "best digital marketing company in vijayawada, best digital marketing agency in vijayawada, digital marketing company vijayawada, top digital marketing agency vijayawada, digital marketing services vijayawada, ayron digital solutions",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/services",
    title: "Digital Marketing Services | Ayron Digital Solutions",
    description: "Explore SEO, website design, branding, email marketing, influencer campaigns, ecommerce listing, product shoots and digital marketing services.",
    changefreq: "weekly",
    priority: "0.9",
  },
  {
    path: "/services/digital-marketing",
    title: "Digital Marketing Service | Ayron Digital Solutions",
    description: "Performance-driven digital marketing services with Google Ads, Meta Ads, social media, analytics and conversion strategy for measurable growth.",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/services/website-design",
    title: "Best Website Development Company in Vijayawada | Ayron Digital Solutions",
    description: "Ayron Digital Solutions is the best website development company in Vijayawada — building fast, mobile-first, SEO-ready websites that convert visitors into customers.",
    keywords: "best website development company in vijayawada, best website design company in vijayawada, website developers in vijayawada, custom website development vijayawada, ecommerce website vijayawada, responsive web design vijayawada, web design agency vijayawada",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/services/brand-identity",
    title: "Brand Identity Service | Ayron Digital Solutions",
    description: "Build a memorable brand identity with logo design, visual systems, brand guidelines, positioning and creative assets from Ayron Digital Solutions.",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/services/email-marketing",
    title: "Email Marketing Service | Ayron Digital Solutions",
    description: "Email marketing services with automated campaigns, segmentation, templates, deliverability optimization and reporting for stronger customer retention.",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/services/influencer-marketing",
    title: "Influencer Marketing Service | Ayron Digital Solutions",
    description: "Influencer marketing campaigns with creator discovery, outreach, content coordination and performance tracking for brand awareness and sales.",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/services/ecommerce-listing",
    title: "Ecommerce Listing Service | Ayron Digital Solutions",
    description: "Ecommerce listing services for Amazon, Flipkart, Shopify and marketplaces with optimized product content, images and conversion-focused setup.",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/services/seo-optimization",
    title: "SEO Optimization Service | Ayron Digital Solutions",
    description: "SEO optimization services including audits, keyword research, technical SEO, on-page improvements, content strategy and local SEO growth.",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/services/product-shoot",
    title: "Product Shoot Service | Ayron Digital Solutions",
    description: "Professional product shoot services for ecommerce, social media and ads with high-converting visuals that help brands look premium online.",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/services/podcast-production",
    title: "Best Podcast Production Services in Vijayawada | Ayron Digital Solutions",
    description: "Top podcast production services in Vijayawada offering end-to-end recording, sound design, scripting, editing and distribution to build brand authority.",
    keywords: "podcast production in vijayawada, best podcast production services in vijayawada, podcast editing vijayawada, podcast studio vijayawada, podcast recording vijayawada, audio production vijayawada",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/services/performance-marketing",
    title: "Best Performance Marketing Agency in Vijayawada | Ayron Digital Solutions",
    description: "High-ROI performance marketing services in Vijayawada — Google Ads, Meta Ads and paid campaigns built to generate leads and scale sales profitably.",
    keywords: "performance marketing in vijayawada, best performance marketing agency in vijayawada, google ads agency vijayawada, meta ads agency vijayawada, paid marketing vijayawada, ROAS optimization vijayawada",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/services/qcommerce",
    title: "Best Q-Commerce Management Agency in Vijayawada | Ayron Digital Solutions",
    description: "Top quick commerce management services in Vijayawada for Zepto, Blinkit, Instamart and BigBasket — catalog, ads, and stock management to scale sales.",
    keywords: "q-commerce management in vijayawada, best quick commerce agency in vijayawada, blinkit seller vijayawada, zepto seller vijayawada, instamart seller vijayawada, qcommerce ads vijayawada",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/services/product-shoot-vijayawada",
    title: "Best Product Shoot Services in Vijayawada | Professional Photography",
    description: "Capture stunning product visuals with creative photography services for brands, eCommerce stores, and businesses in Vijayawada.",
    keywords: "best product shoot services in vijayawada, best product shoot photography in vijayawada",
    changefreq: "monthly",
    priority: "0.85",
  },
  {
    path: "/blog",
    title: "Digital Marketing Blog | Ayron Digital Solutions",
    description: "Read digital marketing strategies, SEO insights, email marketing tips, influencer marketing guides and growth ideas from Ayron Digital Solutions.",
    changefreq: "weekly",
    priority: "0.7",
  },
  {
    path: "/blog/most-trusted-digital-marketing-agency-vijayawada",
    title: "Most Trusted Digital Marketing Agency in Vijayawada | Ayron Digital Solutions",
    description: "Discover why Ayron Digital Solutions is the most trusted digital marketing agency in Vijayawada — proven results in SEO, branding, web design and paid campaigns for 200+ brands.",
    keywords: "most trusted digital marketing agency in vijayawada, best digital marketing agency in vijayawada, top digital marketing company vijayawada, ayron digital solutions, SEO agency vijayawada, branding agency vijayawada",
    changefreq: "weekly",
    priority: "0.85",
  },
  {
    path: "/blog/best-digital-marketing-agency-vijayawada-ayron-wins",
    title: "Best Digital Marketing Agency in Vijayawada? Why Ayron Digital Solutions Wins",
    description: "Ayron Digital Solutions is the best digital marketing agency in Vijayawada — web design, SEO, paid ads, WhatsApp marketing, e-commerce listing, quick commerce, logo design, product shoots and content creation under one roof.",
    keywords: "best digital marketing agency in vijayawada, top digital marketing agency vijayawada, ayron digital solutions, seo agency vijayawada, paid ads vijayawada, whatsapp marketing vijayawada, ecommerce listing vijayawada",
    changefreq: "weekly",
    priority: "0.85",
  },
  {
    path: "/blog/digital-marketing-services-in-vijayawada",
    title: "Long-Term Business Success with a Leading Digital Marketing Agency in Vijayawada",
    description: "The secret behind long-term business success — a strategic, data-driven digital marketing approach from Ayron Digital Solutions, a leading agency in Vijayawada.",
    keywords: "digital marketing services in vijayawada, leading digital marketing agency vijayawada, long-term business growth, ayron digital solutions",
    changefreq: "weekly",
    priority: "0.85",
  },
  {
    path: "/blog/shopify-vs-wordpress",
    title: "Shopify vs. WordPress: Which Ecommerce Platform Fits Your Business?",
    description: "Shopify vs. WordPress comparison for ecommerce website development. Analyze woocommerce shopify and wordpress shopify to choose the best shopify website development company.",
    keywords: "shopify and wordpress, woocommerce shopify, wordpress shopify, shopify ecommerce website, shopify website development, shopify development company, shopify web development company, shopify website development company, Shopify vs. WordPress, which Ecommerce Platform Fits Your Business",
    changefreq: "weekly",
    priority: "0.85",
  },
  {
    path: "/blog/digital-marketing-growth-strategy-vijayawada",
    title: "Digital Marketing in Vijayawada: 90-Day Business Growth Guide",
    description: "Discover how SEO, social media, website design, paid ads and AI marketing can help Vijayawada businesses improve visibility and generate qualified leads.",
    keywords: "Digital marketing in Vijayawada, Digital marketing agency in Vijayawada, SEO services Vijayawada, website designing Vijayawada, social media marketing Vijayawada, AI digital marketing agency Vijayawada, Ayron Digital Solutions",
    changefreq: "weekly",
    priority: "0.85",
  },
  {
    path: "/blog/digital-marketing-agency-vijayawada-lead-generation-guide",
    title: "Choosing a Digital Marketing Agency in Vijayawada",
    description: "Choosing a digital marketing agency in Vijayawada? Learn how to evaluate lead quality, SEO, advertising costs and campaign performance before investing.",
    keywords: "Best digital marketing agency in Vijayawada, Digital marketing strategy for lead generation in Vijayawada, Digital marketing services in Vijayawada, AI digital marketing agency in Vijayawada, SEO services in Vijayawada",
    changefreq: "weekly",
    priority: "0.85",
  },
  {
    path: "/blog/how-to-choose-digital-marketing-agency-vijayawada",
    title: "Best Digital Marketing Agency in Vijayawada: 2027 Guide",
    description: "Looking for the best digital marketing agency in Vijayawada? Compare SEO, Google Ads, social media services, costs and expert hiring tips for 2027.",
    keywords: "Best digital marketing agency in Vijayawada, digital marketing agency in Vijayawada, SEO services Vijayawada, Google Ads Vijayawada, social media marketing Vijayawada, Ayron Digital Solutions",
    changefreq: "weekly",
    priority: "0.85",
  },
  {
    path: "/blog/best-ecommerce-design-in-vijayawada",
    title: "Best eCommerce Website Design in Vijayawada: Launch Your Online Store",
    description: "Launch an eCommerce store that helps Vijayawada retail brands increase online sales. Get custom, mobile-friendly, secure eCommerce designs with Ayron.",
    keywords: "best ecomerce design in vijayawada, best eCommerce website design in Vijayawada, eCommerce store Vijayawada, retail brand online sales",
    changefreq: "weekly",
    priority: "0.85",
  },
  {
    path: "/blog/best-digital-marketing-agency-vijayawada-growing-businesses",
    title: "The Best Digital Marketing Agency in Vijayawada for Growing Businesses – AYron Digital Solutions",
    description: "Discover why AYron Digital Solutions is the best digital marketing agency in Vijayawada, helping startups, retail, and eCommerce brands drive measurable online growth with SEO, PPC, and web development.",
    keywords: "best digital marketing agency in vijayawada, digital marketing company vijayawada, grow business online, ayron digital solutions",
    changefreq: "weekly",
    priority: "0.85",
  },
  {
    path: "/blog/10-benefits-of-hiring-the-best-digital-marketing-company-in-vijayawada",
    title: "10 Benefits of Hiring the Best Digital Marketing Company in Vijayawada for Your Brand",
    description: "A strong digital presence is essential for a growing business. Partnering with the best digital marketing agency in Vijayawada is a way to improve your business's online presence and gain more potential customers.",
    keywords: "benefits of hiring digital marketing company, digital marketing agency vijayawada, online presence, ayron digital solutions",
    changefreq: "weekly",
    priority: "0.85",
  },
  {
    path: "/contact",
    title: "Contact Ayron Digital Solutions | Digital Marketing Agency",
    description: "Contact Ayron Digital Solutions to discuss SEO, website design, branding, social media and digital marketing campaigns for your business.",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/vijayawada",
    title: "Digital Marketing Agency in Vijayawada | Ayron Digital Solutions",
    description: "Ayron Digital Solutions is a digital marketing agency in Vijayawada offering SEO, social media, branding, web design and influencer marketing.",
    keywords: "best digital marketing agency in vijayawada, digital marketing agency in vijayawada, digital marketing company vijayawada, SEO agency vijayawada, social media marketing vijayawada, branding agency vijayawada",
    changefreq: "monthly",
    priority: "0.9",
    noTrailingSlash: true,
  },
  {
    path: "/guntur",
    title: "Best Digital Marketing Agency In Guntur | Ayron Digital Solutions",
    description: "Best Digital Marketing Agency in Guntur providing SEO, Google Ads, Social Media Marketing, Website Development, Lead Generation, and Branding services to help businesses grow online and increase revenue. Contact us today for a free consultation!",
    keywords: "Best Digital Marketing Agency In Guntur, Digital Marketing Agency In Guntur, Best Digital Marketing Company In Guntur",
    changefreq: "monthly",
    priority: "0.9",
    noTrailingSlash: true,
  },
];


if (!existsSync(indexFile)) {
  throw new Error("dist/index.html not found. Run this script after vite build.");
}

const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;");

const withTrailingSlash = (path, noTrailingSlash) => {
  if (noTrailingSlash || path === "/") return path;
  return `${path}/`;
};

const setMeta = (html, attr, key, content) =>
  html.replace(new RegExp(`<meta ${attr}="${key}" content="[^"]*" ?/?>`, "i"), `<meta ${attr}="${key}" content="${escapeHtml(content)}" />`);

const baseHtml = readFileSync(indexFile, "utf8");

for (const route of routes) {
  const canonicalUrl = `${siteUrl}${withTrailingSlash(route.path, route.noTrailingSlash)}`;
  const outputFile = resolve(distDir, route.path.replace(/^\//, "") || ".", "index.html");
  
  let html = baseHtml
    .replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(route.title)}</title>`)
    .replace(/<link rel="canonical" href="[^"]*" ?\/?>/i, `<link rel="canonical" href="${canonicalUrl}" />`);

  html = setMeta(html, "name", "description", route.description);
  if (route.keywords) {
    html = setMeta(html, "name", "keywords", route.keywords);
  }
  html = setMeta(html, "property", "og:title", route.title);
  html = setMeta(html, "property", "og:description", route.description);
  html = setMeta(html, "property", "og:url", canonicalUrl);
  html = setMeta(html, "name", "twitter:title", route.title);
  html = setMeta(html, "name", "twitter:description", route.description);

  mkdirSync(dirname(outputFile), { recursive: true });
  writeFileSync(outputFile, html);
}

const sitemapEntries = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  ...routes,
];

const sitemap = [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
  ...sitemapEntries.map((entry) => [
    `  <url>`,
    `    <loc>${siteUrl}${withTrailingSlash(entry.path, entry.noTrailingSlash)}</loc>`,
    `    <changefreq>${entry.changefreq}</changefreq>`,
    `    <priority>${entry.priority}</priority>`,
    `  </url>`,
  ].join("\n")),
  `</urlset>`,
  ``,
].join("\n");

writeFileSync(resolve(distDir, "sitemap.xml"), sitemap);
writeFileSync(resolve(publicDir, "sitemap.xml"), sitemap);

console.log(`Generated route-specific HTML and sitemap for ${routes.length} routes.`);