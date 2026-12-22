export const VERNO_REPO_URL = 'https://github.com/verlinof/verno-download-manager'
export const VERNO_RELEASES_URL = `${VERNO_REPO_URL}/releases`
export const VERNO_LATEST_RELEASE_URL = `${VERNO_REPO_URL}/releases/tag/v1.3.0`
export const VERNO_AUTHOR_URL = 'https://github.com/verlinof'

export const VERNO_DOWNLOADS = {
  version: 'v1.3.0',
  publishedAt: 'December 22, 2026',
  installer: {
    label: 'Windows Installer',
    filename: 'VernoDownloadManagerSetup.exe',
    url: `${VERNO_REPO_URL}/releases/download/v1.3.0/VernoDownloadManagerSetup.exe`,
    size: '10.57 MB',
    sha256: '445cc567d8ed85fd825697cd93324a65f1efcccd746ffffa4c4ed9be65174839',
    notes: 'Installs desktop app, Start Menu & Desktop shortcuts, optional startup entry, and extension/ folder.',
  },
  portable: {
    label: 'Portable Archive',
    filename: 'verno-download-manager-v1.3.0-windows-amd64.zip',
    url: `${VERNO_REPO_URL}/releases/download/v1.3.0/verno-download-manager-v1.3.0-windows-amd64.zip`,
    size: '9.96 MB',
    sha256: '8b0e94780e707b45e490d18150aeaf4212dc1ea3f05eacd46d0c01b3878094d4',
    notes: 'Contains standalone verno-download-manager.exe, extension/, and README.md.',
  },
  macDmg: {
    label: 'macOS Disk Image',
    filename: 'verno-download-manager-v1.3.0-macos-universal.dmg',
    url: `${VERNO_REPO_URL}/releases/download/v1.3.0/verno-download-manager-v1.3.0-macos-universal.dmg`,
    size: '18.04 MB',
    sha256: 'da11e9b4eaea718494d97fcb8218efaf4d9ca32b5223ab836db6b3ee80163b4b',
    notes: 'Universal build for both Apple Silicon (M1–M4) and Intel Macs. Drag Verno into Applications.',
  },
  macZip: {
    label: 'macOS Archive',
    filename: 'verno-download-manager-v1.3.0-macos-universal.zip',
    url: `${VERNO_REPO_URL}/releases/download/v1.3.0/verno-download-manager-v1.3.0-macos-universal.zip`,
    size: '17.02 MB',
    sha256: '27da2229122d8fe8a20386d36fae9a8ab28bc7e72453509e7df4e1ec2aeacf58',
    notes: 'Universal macOS .zip bundle ready to extract and run alongside the browser extension.',
  },
}

export const RELEASES = [
  {
    version: 'v1.3.0',
    date: 'Dec 22, 2026',
    title: 'Bright Tropical Ocean Light Mode & macOS Universal',
    latest: true,
    highlights: [
      'Bright Tropical Ocean light mode as the new default across the toolbar, sidebar, transfer table, footer, and dialogs.',
      'Quick sun/moon Light / Dark mode toggle in the toolbar, persisted automatically via localStorage.',
      'Smooth light startup background (#ffffff) to avoid any dark flash on launch.',
      'Universal macOS builds (.dmg and .zip) published alongside Windows installer and portable archive.',
    ],
  },
  {
    version: 'v1.2.0',
    date: 'Dec 21, 2026',
    title: 'Native Completion Toasts & Cross-Platform Prep',
    latest: false,
    highlights: [
      'Native Windows toast notifications (and macOS notifications via osascript) when a download completes, even while minimized to the system tray.',
      'Clickable toast actions: click the body to highlight the file in the folder, or trigger Open file and Open folder directly.',
      'Improved file manager integration, startup helpers, and GitHub Actions workflow for macOS universal (.zip and .dmg) builds.',
    ],
  },
  {
    version: 'v1.0.0',
    date: 'Dec 18, 2026',
    title: 'Initial Windows Release',
    latest: false,
    highlights: [
      'Multi-connection parallel Range engine (up to 16 connections per file) with automatic single-stream fallback.',
      'Atomic pause, resume, and queue persistence stored in %APPDATA%\\VernoDownloadManager\\state.json.',
      'Manifest V3 browser extension for Chrome, Edge, and Brave with hardened local bridge on 127.0.0.1:19876.',
      'Single-instance lock, system tray menu (Show Verno, Pause All, Quit), and optional Windows startup.',
    ],
  },
]

export const ARCHITECTURE_MODULES = [
  {
    path: 'internal/downloader/',
    lang: 'Go',
    role: 'Core Download Engine',
    detail:
      'Probes remote URLs for file size and Range header support, splits eligible files into up to 16 parallel chunks, handles single-stream fallback, and manages the download queue.',
  },
  {
    path: 'internal/bridge/',
    lang: 'Go',
    role: 'Hardened Local Bridge',
    detail:
      'Listens strictly on 127.0.0.1:19876 for direct communication with the Chromium extension and rejects non-extension web origins with 403 Forbidden.',
  },
  {
    path: 'internal/store/',
    lang: 'Go',
    role: 'Atomic JSON Persistence',
    detail:
      'Saves chunk byte offsets and queue state atomically to %APPDATA%\\VernoDownloadManager\\state.json so interrupted downloads recover cleanly.',
  },
  {
    path: 'internal/app/',
    lang: 'Go',
    role: 'Wails Controller & Native Shell',
    detail:
      'Coordinates the Wails v2 runtime, system tray menu, Windows startup helper, single-instance lock, focus restoration, and completion notifications.',
  },
  {
    path: 'internal/sys/',
    lang: 'Go',
    role: 'Filesystem Helpers',
    detail:
      'Handles Windows filename sanitization and collision resolution so saved files never overwrite existing downloads unexpectedly.',
  },
  {
    path: 'internal/model/',
    lang: 'Go',
    role: 'Shared Data Models',
    detail:
      'Defines the shared structs for download tasks, chunk states, probe results, and settings across backend packages.',
  },
  {
    path: 'extension/',
    lang: 'JavaScript',
    role: 'Manifest V3 Browser Extension',
    detail:
      'Supports Chrome, Edge, and Brave with right-click "Download with Verno" context menus, auto-intercept filters, and live connection status.',
  },
  {
    path: 'frontend/',
    lang: 'React + Tailwind',
    role: 'Desktop Interface',
    detail:
      'Built with Vite, React, and Tailwind CSS and embedded straight into the Windows executable via Wails v2 WebView2.',
  },
  {
    path: 'installer/',
    lang: 'Inno Setup',
    role: 'Windows Installer Script',
    detail:
      'Defines verno.iss to package the desktop binary, Start Menu & Desktop shortcuts, optional startup toggle, and unpacked extension folder.',
  },
  {
    path: 'main.go',
    lang: 'Go',
    role: 'Application Entry Point',
    detail:
      'Boots Wails v2, embeds built frontend assets and ocean-themed tray icons, and wires the native Windows application lifecycle.',
  },
]

export const LANGUAGE_BREAKDOWN = [
  { name: 'Go', share: 53, color: '#0B83BA' },
  { name: 'JavaScript', share: 37, color: '#0D9482' },
  { name: 'CSS', share: 8, color: '#38BDF8' },
  { name: 'HTML & Inno Setup', share: 2, color: '#99E2D8' },
]

export const SETUP_COMMANDS = {
  devRun: 'go run -tags desktop,dev .',
  buildFrontend: 'cd frontend && pnpm install && pnpm build',
  buildExe: 'go build -tags desktop,production -ldflags "-H windowsgui" -o verno-download-manager.exe .',
  buildInstaller: 'iscc installer/verno.iss',
  runTests: 'go test ./...',
}
