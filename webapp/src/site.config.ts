export const site = {
  brand: 'Grimoire',
  domain: 'grimoireapp.org',
  url: 'https://grimoireapp.org',
  orgUrl: 'https://github.com/Operation-Grimoire',
  description: 'Grimoire is an open-source reader for Android, Mac, Windows, and Linux. Read light novels, web novels, and your own EPUB and TXT files offline, organize your library, and optionally sync with Grimoire Cloud.',
  android: {
    repo: 'Operation-Grimoire/grimoire',
    repoUrl: 'https://github.com/Operation-Grimoire/grimoire',
    apkAssetName: 'grimoire.apk',
    latestApkUrl: 'https://github.com/Operation-Grimoire/grimoire/releases/latest/download/grimoire.apk',
    latestReleaseUrl: 'https://github.com/Operation-Grimoire/grimoire/releases/latest',
    packageName: 'io.grimoire.app',
  },
  desktop: {
    repo: 'Operation-Grimoire/grimoire-desktop',
    repoUrl: 'https://github.com/Operation-Grimoire/grimoire-desktop',
    releasesUrl: 'https://github.com/Operation-Grimoire/grimoire-desktop/releases',
    releasesApiUrl: 'https://api.github.com/repos/Operation-Grimoire/grimoire-desktop/releases?per_page=10',
  },
  cloud: {
    name: 'Grimoire Cloud',
    url: 'https://cloud.grimoireapp.org',
    pricingUrl: 'https://cloud.grimoireapp.org/pricing',
  },
} as const;
