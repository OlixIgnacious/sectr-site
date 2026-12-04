export const siteConfig = {
  siteUrl: (process.env.SITE_URL || 'https://sectr.one').replace(/\/+$/, ''),
  appName: 'Sectr',
  version: '1.0.0',
  minMacOS: 'macOS 15.0 (Sequoia)',
  developer: 'Ashwini Sharma (Olix Studios)',
  githubRepo: 'https://github.com/OlixIgnacious/sectr',
  releasesUrl: 'https://github.com/OlixIgnacious/sectr/releases',
  issuesUrl: 'https://github.com/OlixIgnacious/sectr/issues',
  appStoreUrl: '',
  homebrewCmd: 'brew install --cask OlixIgnacious/tap/sectr',
  supportEmail: 'ashwini.sharma0807@gmail.com',
  lastmod: '2026-12-04'
};
