import { cacheLife } from 'next/cache'
import { VERNO_DOWNLOADS, VERNO_REPO_URL } from '@/data/verno'

export const VERNO_LATEST_API_URL =
  'https://api.github.com/repos/verlinof/verno-download-manager/releases/latest'
export const VERNO_LATEST_PAGE_URL = `${VERNO_REPO_URL}/releases/latest`
export const VERNO_LATEST_INSTALLER_FALLBACK_URL =
  `${VERNO_REPO_URL}/releases/latest/download/VernoDownloadManagerSetup.exe`

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return null
  const mb = bytes / (1024 * 1024)
  return `${mb.toFixed(2)} MB`
}

function formatDate(iso) {
  if (!iso) return VERNO_DOWNLOADS.publishedAt
  const parsed = new Date(iso)
  if (Number.isNaN(parsed.getTime())) return VERNO_DOWNLOADS.publishedAt
  return parsed.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function extractSha256(asset) {
  if (!asset || typeof asset.digest !== 'string') return null
  return asset.digest.startsWith('sha256:')
    ? asset.digest.slice('sha256:'.length)
    : asset.digest
}

function mapAsset(asset, fallback) {
  if (!asset) return fallback
  return {
    ...fallback,
    filename: asset.name || fallback.filename,
    url: asset.browser_download_url || fallback.url,
    size: formatBytes(asset.size) || fallback.size,
    sha256: extractSha256(asset),
  }
}

export function getFallbackRelease() {
  return {
    version: VERNO_DOWNLOADS.version,
    publishedAt: VERNO_DOWNLOADS.publishedAt,
    releaseUrl: VERNO_LATEST_PAGE_URL,
    installer: {
      ...VERNO_DOWNLOADS.installer,
      url: VERNO_LATEST_INSTALLER_FALLBACK_URL,
    },
    portable: {
      ...VERNO_DOWNLOADS.portable,
      url: VERNO_LATEST_PAGE_URL,
    },
    macDmg: {
      label: 'macOS Disk Image',
      filename: 'macos-universal.dmg',
      url: VERNO_LATEST_PAGE_URL,
      size: null,
      sha256: null,
      notes: 'Universal macOS disk image (.dmg).',
    },
    macZip: {
      label: 'macOS Archive',
      filename: 'macos-universal.zip',
      url: VERNO_LATEST_PAGE_URL,
      size: null,
      sha256: null,
      notes: 'Universal macOS archive (.zip).',
    },
    isFallback: true,
  }
}

export async function getLatestRelease() {
  'use cache'
  cacheLife({
    stale: 300,
    revalidate: 300,
    expire: 3600,
  })

  const fallback = getFallbackRelease()

  try {
    const res = await fetch(VERNO_LATEST_API_URL, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'vdm-web',
      },
      signal: AbortSignal.timeout(5000),
    })

    if (!res.ok) {
      return fallback
    }

    const data = await res.json()
    const assets = Array.isArray(data.assets) ? data.assets : []

    const winInstaller = assets.find(
      (a) => typeof a?.name === 'string' && a.name.endsWith('VernoDownloadManagerSetup.exe')
    )
    const winPortable = assets.find(
      (a) => typeof a?.name === 'string' && a.name.endsWith('-windows-amd64.zip')
    )
    const macDmg = assets.find(
      (a) => typeof a?.name === 'string' && a.name.endsWith('-macos-universal.dmg')
    )
    const macZip = assets.find(
      (a) => typeof a?.name === 'string' && a.name.endsWith('-macos-universal.zip')
    )

    return {
      version: data.tag_name || fallback.version,
      publishedAt: formatDate(data.published_at),
      releaseUrl: data.html_url || VERNO_LATEST_PAGE_URL,
      installer: mapAsset(winInstaller, fallback.installer),
      portable: mapAsset(winPortable, fallback.portable),
      macDmg: mapAsset(macDmg, fallback.macDmg),
      macZip: mapAsset(macZip, fallback.macZip),
      isFallback: false,
    }
  } catch {
    return fallback
  }
}
