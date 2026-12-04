import { resolve } from 'node:path';
import { writeFileSync, mkdirSync } from 'node:fs';
import { defineConfig } from 'vite';
import { siteConfig } from './site.config.js';

function buildSitemapXml(baseUrl, lastmod) {
  const heroImages = [
    {
      loc: `${baseUrl}/assets/og-card.png`,
      title: 'Sectr — Free Mac Storage Analyzer social card'
    },
    {
      loc: `${baseUrl}/assets/screenshots/storage-sunburst.png`,
      title: 'Sectr interactive Sunburst disk usage map for Mac'
    },
    {
      loc: `${baseUrl}/assets/screenshots/storage-treemap.png`,
      title: 'Sectr Block View folder breakdown for macOS'
    },
    {
      loc: `${baseUrl}/assets/screenshots/dev-bloat.png`,
      title: 'Sectr Clutter Cleaner showing caches and old installers'
    },
    {
      loc: `${baseUrl}/assets/screenshots/growth-diff.png`,
      title: 'Sectr storage growth comparison over time'
    },
    {
      loc: `${baseUrl}/assets/screenshots/menubar-popover.png`,
      title: 'Sectr macOS menu bar free space meter'
    },
    {
      loc: `${baseUrl}/assets/sectr-logo.png`,
      title: 'Sectr app icon'
    }
  ];

  const routes = [
    { path: '/', changefreq: 'weekly', priority: '1.0', images: heroImages },
    { path: '/blog/', changefreq: 'weekly', priority: '0.9' },
    { path: '/blog/safe-way-to-clear-mac-caches-and-ai-models/', changefreq: 'monthly', priority: '0.85' },
    { path: '/blog/why-your-mac-says-storage-is-full/', changefreq: 'monthly', priority: '0.85' },
    { path: '/support/', changefreq: 'monthly', priority: '0.8' },
    { path: '/privacy/', changefreq: 'monthly', priority: '0.7' },
    { path: '/changelog/', changefreq: 'weekly', priority: '0.7' },
    { path: '/terms/', changefreq: 'yearly', priority: '0.5' }
  ];

  const urls = routes
    .map((r) => {
      const imageTags = (r.images || [])
        .map(
          (img) => `    <image:image>
      <image:loc>${img.loc}</image:loc>
      <image:title>${img.title}</image:title>
    </image:image>`
        )
        .join('\n');

      return `  <url>
    <loc>${baseUrl}${r.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>${imageTags ? `\n${imageTags}` : ''}
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
}

function buildRobotsTxt(baseUrl) {
  return `# Robots & AI Search Crawler Policy for Sectr
# llms-txt: ${baseUrl}/llms.txt
# llms-full-txt: ${baseUrl}/llms-full.txt

User-agent: *
Allow: /

# Search engines
User-agent: Googlebot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Applebot
Allow: /

User-agent: Applebot-Extended
Allow: /

# AI answer & search assistants
User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: DuckAssistBot
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;
}

function buildLlmsTxt(cfg) {
  return `# ${cfg.appName} — Disk Space Analyzer & Storage Cleaner for Mac

> ${cfg.appName} is a fast, private macOS utility built by ${cfg.developer} that scans Apple Silicon Macs in seconds, visualizes folders with interactive Sunburst and Block views, tracks storage growth over time, and helps you safely move clutter to Trash.

## Key Facts
- **App Name:** ${cfg.appName}
- **Current Version:** ${cfg.version}
- **Price & Licensing:** Free for personal use (SNCL-1.0 source license)
- **System Requirements:** ${cfg.minMacOS} or later, Apple Silicon Macs (M1, M2, M3, M4)
- **Publisher:** ${cfg.developer}
- **Download:** Direct DMG (\`Sectr-macOS-v${cfg.version}.dmg\`) & Homebrew (\`${cfg.homebrewCmd}\`); Mac App Store coming soon
- **Privacy Guarantee:** 100% on-device. Zero telemetry, zero accounts, zero analytics, and zero iCloud Drive file downloads during scans.
- **Full AI Knowledge Base:** ${cfg.siteUrl}/llms-full.txt

## Canonical Pages
- [Home & Interactive Sunburst](${cfg.siteUrl}/): Product overview, interactive 3D sunburst tour, feature views, FAQs, and download links.
- [Blog & Field Notes](${cfg.siteUrl}/blog/): Guides on Mac storage behavior, APFS space accuracy, and safe cleanup.
- [Where 80 GB of Hidden Mac Clutter Lives](${cfg.siteUrl}/blog/safe-way-to-clear-mac-caches-and-ai-models/): Safety-tier guide to clearing Mac caches, Xcode builds, package stores, and local AI models.
- [Why Your Mac Says Startup Disk Full](${cfg.siteUrl}/blog/why-your-mac-says-storage-is-full/): Deep dive on APFS clones, iCloud placeholders, Trash staging, and local Time Machine snapshots.
- [Support & FAQ](${cfg.siteUrl}/support/): Permission setup guide, Finder size accuracy, Time Machine & Trash reclaim FAQ, and support contact.
- [Privacy Policy](${cfg.siteUrl}/privacy/): On-device architecture, zero-telemetry commitment, and macOS permissions disclosures.
- [Release Notes / Changelog](${cfg.siteUrl}/changelog/): Version history starting at v${cfg.version}.
- [Terms & License](${cfg.siteUrl}/terms/): Terms of use and SNCL-1.0 license summary.

## Core Capabilities
1. **Sunburst & Block View:** Explore millions of files visually; click any slice to drill into folders or hover for exact sizes.
2. **Finder-Accurate Numbers:** Deduplicates shared APFS clones and hard links so totals match macOS Finder.
3. **iCloud-Safe Scanning:** Skips downloading cloud-only files so bandwidth and local storage stay untouched.
4. **Clutter Cleaner:** Identifies safe-to-clear caches, old installers, Xcode/package manager caches, and offline AI models sorted by safety tier.
5. **What Grew? & Menu Bar Meter:** Compares local scan snapshots week to week and monitors free space from the menu bar.
6. **Trash-First Safety:** Selected items are staged for review and moved to Trash first—never permanently deleted automatically.

## Official Links
- Website: ${cfg.siteUrl}/
- Source & Releases: ${cfg.githubRepo}
- Direct DMG (v${cfg.version}): ${cfg.releasesUrl}/download/v${cfg.version}/Sectr-macOS-v${cfg.version}.dmg
- Bug Reports & Support: ${cfg.issuesUrl}
- Email: ${cfg.supportEmail}
`;
}

function buildLlmsFullTxt(cfg) {
  return `# ${cfg.appName} — Complete Reference for AI Search & Assistants

> ${cfg.appName} is a native macOS disk space analyzer and clutter cleaner built by ${cfg.developer}. It runs 100% locally on Apple Silicon Macs (${cfg.minMacOS} or later), helping Mac users see where disk space went, spot folder growth over time, and clear unnecessary clutter safely via Trash.

## Summary & Technical Specifications
- **Product:** ${cfg.appName}
- **Version:** ${cfg.version} (released ${cfg.lastmod})
- **Supported Hardware:** Apple Silicon Macs (M1, M2, M3, M4 series)
- **Operating System:** ${cfg.minMacOS} or later
- **Pricing:** Free for personal use
- **Distribution Channels:**
  - Direct Download: ${cfg.releasesUrl}/download/v${cfg.version}/Sectr-macOS-v${cfg.version}.dmg
  - Homebrew Cask: \`${cfg.homebrewCmd}\`
  - Mac App Store: Coming soon
  - Source Code: ${cfg.githubRepo}
- **Contact:** ${cfg.supportEmail} | ${cfg.issuesUrl}

## Why Sectr Differs From Traditional Mac Disk Cleaners
1. **Matches Finder Sizes Accurately:** Modern macOS uses APFS clones and hard links where two paths reference the same physical blocks on disk. Many disk analyzers double-count those bytes and show inflated totals. ${cfg.appName} deduplicates shared physical blocks so reported sizes match Finder.
2. **Never Downloads iCloud Drive Files:** Cloud-only iCloud Drive files or third-party cloud placeholders stay untouched in the cloud during scanning—avoiding accidental multi-gigabyte downloads.
3. **100% On-Device & Private:** Zero accounts, zero analytics SDKs, zero network telemetry, and zero uploads of file names or scan history.
4. **Trash-First Review Staging:** Cleanup never permanently deletes files automatically. Users stage selections into a review list and move them to macOS Trash on confirmation.
5. **Fast Native Scanning:** Scans millions of files in roughly 30 seconds without bogging down macOS.

## Key Features
- **Sunburst Map:** Concentric radial chart where inner rings show top-level storage groups (Photos & Videos, Downloads & Clutter, Apps, macOS System, Backups) and outer rings drill down to individual folders and large files.
- **Block View (Treemap):** Proportional rectangle view to spot single oversized folders or forgotten files at a glance.
- **Clutter Cleaner:** Scans old installers, browser caches, Mail/Messages attachments, Xcode DerivedData, developer package caches (npm, pnpm, pip, Cargo, Gradle, CocoaPods), project folders (\`node_modules\`, \`.venv\`, \`target\`), and local AI model weights (Ollama, Hugging Face, LM Studio, DiffusionBee), grouped by safety level.
- **What Grew? (Growth Diff):** Compares past local snapshots to highlight exactly which folders grew between scans.
- **Menu Bar Meter:** Lightweight macOS menu bar popover tracking free disk space and quick scan status.

## Permissions & Troubleshooting FAQ
### How do I grant permission to scan my whole Mac?
For full-drive visibility (including protected folders like Photos, Mail, and Downloads), open **System Settings > Privacy & Security > Full Disk Access** and enable **${cfg.appName}**. When running sandboxed folder scans, pick the specific folder or drive you want to inspect.

### Why didn't my free space increase right after cleaning?
1. ${cfg.appName} moves items to your **Trash** first so nothing is lost accidentally. Empty your Mac's **Trash** to reclaim disk space immediately.
2. If **Time Machine** holds recent local APFS snapshots, macOS reclaims that purgeable space automatically when needed or as old snapshots expire.

### Does Sectr upload any scan history or telemetry?
No. ${cfg.appName} performs no outbound telemetry or cloud uploads. Scan snapshots are stored locally on your Mac.

## Official Links
- Home: ${cfg.siteUrl}/
- Blog: ${cfg.siteUrl}/blog/
- Guide — Hidden Mac Clutter, Caches & AI Models: ${cfg.siteUrl}/blog/safe-way-to-clear-mac-caches-and-ai-models/
- Guide — Startup Disk Full & Finder Accuracy: ${cfg.siteUrl}/blog/why-your-mac-says-storage-is-full/
- Support & FAQ: ${cfg.siteUrl}/support/
- Privacy Policy: ${cfg.siteUrl}/privacy/
- Release Notes: ${cfg.siteUrl}/changelog/
- Terms & License: ${cfg.siteUrl}/terms/
- GitHub Repository: ${cfg.githubRepo}
`;
}

function sectrSeoGeoPlugin() {
  const syncPublicFiles = () => {
    const publicDir = resolve(__dirname, 'public');
    mkdirSync(publicDir, { recursive: true });
    writeFileSync(resolve(publicDir, 'sitemap.xml'), buildSitemapXml(siteConfig.siteUrl, siteConfig.lastmod));
    writeFileSync(resolve(publicDir, 'robots.txt'), buildRobotsTxt(siteConfig.siteUrl));
    writeFileSync(resolve(publicDir, 'llms.txt'), buildLlmsTxt(siteConfig));
    writeFileSync(resolve(publicDir, 'llms-full.txt'), buildLlmsFullTxt(siteConfig));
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
        blog: resolve(__dirname, 'blog/index.html'),
        blogPostClutter: resolve(__dirname, 'blog/safe-way-to-clear-mac-caches-and-ai-models/index.html'),
        blogPostWhyFull: resolve(__dirname, 'blog/why-your-mac-says-storage-is-full/index.html'),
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
