import { resolve } from 'node:path';
import { writeFileSync, mkdirSync } from 'node:fs';
import { defineConfig } from 'vite';
import { siteConfig } from './site.config.js';

function buildSitemapXml(baseUrl, lastmod) {
  const routes = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/support/', changefreq: 'monthly', priority: '0.8' },
    { path: '/privacy/', changefreq: 'monthly', priority: '0.7' },
    { path: '/changelog/', changefreq: 'weekly', priority: '0.7' },
    { path: '/terms/', changefreq: 'yearly', priority: '0.5' }
  ];

  const urls = routes
    .map(
      (r) => `  <url>
    <loc>${baseUrl}${r.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function buildRobotsTxt(baseUrl) {
  return `# Robots & AI Crawler Policy for Sectr
User-agent: *
Allow: /

# Search & Generative AI crawlers
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Applebot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;
}

function buildLlmsTxt(cfg) {
  return `# ${cfg.appName} — Native Disk Space Analyzer & Clutter Cleaner for Mac

> ${cfg.appName} is a fast, private macOS app built by ${cfg.developer} that scans your Mac in seconds, shows where storage went as an interactive Sunburst map or Block View, tracks folder growth over time, and helps you safely clear developer & AI clutter.

## Key Facts
- **App Name:** ${cfg.appName}
- **Current Version:** ${cfg.version}
- **Platform:** ${cfg.minMacOS} or later (Apple Silicon native)
- **Publisher:** ${cfg.developer}
- **Distribution:** Mac App Store (Sandboxed) & Direct DMG / Homebrew (\`${cfg.homebrewCmd}\`)
- **Privacy Guarantee:** 100% on-device. Zero telemetry, zero analytics, zero accounts, and zero iCloud file downloads during scans.

## Canonical Pages
- [Home & Interactive Sunburst](${cfg.siteUrl}/): Product overview, interactive 3D sunburst tour, feature views, and downloads.
- [Support & FAQ](${cfg.siteUrl}/support/): Mac App Store Support URL, folder permission guide, Time Machine & Trash space FAQs, and issue reporting.
- [Privacy Policy](${cfg.siteUrl}/privacy/): App Store Connect privacy disclosures, App Sandbox security-scoped bookmarks, and local storage details.
- [Release Notes / Changelog](${cfg.siteUrl}/changelog/): Version history starting at v${cfg.version}.
- [Terms & License](${cfg.siteUrl}/terms/): Mac App Store EULA & SNCL-1.0 open-source license summary.

## Core Capabilities
1. **Sunburst & Block View:** Explore millions of files visually; click any slice to drill into folders or hover for exact sizes.
2. **Finder-Accurate Numbers:** Deduplicates shared APFS clones and hard links so totals match macOS Finder.
3. **iCloud-Safe Scanning:** Skips downloading cloud-only files so your bandwidth and local disk stay untouched.
4. **Dev & AI Clutter Cleaner:** Surfaces Xcode caches, package manager caches (npm, pnpm, pip, Cargo, Gradle, CocoaPods), project folders (node_modules, .venv, target), and local AI model weights (Ollama, Hugging Face, LM Studio, DiffusionBee) sorted by safety tier.
5. **Growth History & Menu Bar Helper:** Compares saved local snapshots over time and shows free space from the macOS menu bar.
6. **Trash-First Safety:** Never deletes files automatically; selected items are staged for review and moved to Trash.

## Official Links
- Source & Releases: ${cfg.githubRepo}
- Bug Reports & Support: ${cfg.issuesUrl}
- Email: ${cfg.supportEmail}
`;
}

function sectrSeoGeoPlugin() {
  const syncPublicFiles = () => {
    const publicDir = resolve(__dirname, 'public');
    mkdirSync(publicDir, { recursive: true });
    writeFileSync(resolve(publicDir, 'sitemap.xml'), buildSitemapXml(siteConfig.siteUrl, siteConfig.lastmod));
    writeFileSync(resolve(publicDir, 'robots.txt'), buildRobotsTxt(siteConfig.siteUrl));
    writeFileSync(resolve(publicDir, 'llms.txt'), buildLlmsTxt(siteConfig));
  };

  return {
    name: 'sectr-seo-geo',
    buildStart() {
      syncPublicFiles();
    },
    configureServer() {
      syncPublicFiles();
    },
    transformIndexHtml(html) {
      return html
        .replaceAll('%SITE_URL%', siteConfig.siteUrl)
        .replaceAll('%SUPPORT_EMAIL%', siteConfig.supportEmail)
        .replaceAll('%LASTMOD%', siteConfig.lastmod);
    }
  };
}

export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [sectrSeoGeoPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        privacy: resolve(__dirname, 'privacy/index.html'),
        support: resolve(__dirname, 'support/index.html'),
        terms: resolve(__dirname, 'terms/index.html'),
        changelog: resolve(__dirname, 'changelog/index.html'),
        notFound: resolve(__dirname, '404.html')
      },
      output: {
        manualChunks: {
          three: ['three']
        }
      }
    }
  }
});
