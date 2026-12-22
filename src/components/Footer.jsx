import { VERNO_AUTHOR_URL, VERNO_RELEASES_URL, VERNO_REPO_URL } from '@/data/verno'
import BrightWaves from './BrightWaves'
import GitHubIcon from './GitHubIcon'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-white pt-14">
      <div className="relative z-10 mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-6 pb-8 sm:grid-cols-2 sm:px-10 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <div className="flex items-center gap-2.5">
            <img
              src="/verno-icon.png"
              alt="Verno Download Manager"
              className="h-8 w-8 rounded-[9px]"
            />
            <span className="text-[17px] font-bold tracking-[-0.02em] text-[#0B1D26]">
              Verno Download Manager
            </span>
          </div>
          <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-[#526A76]">
            A lightweight Go + Wails v2 download manager with multi-connection chunks,
            atomic resume state, and private browser integration.
          </p>
          <p className="mt-4 text-[12px] text-[#6B8490]">
            Built by{' '}
            <a
              href={VERNO_AUTHOR_URL}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[#0284C7] hover:underline"
            >
              verlinof
            </a>{' '}
            · © 2026
          </p>
        </div>

        <div>
          <div className="text-[12px] font-semibold text-[#647D89]">Explore</div>
          <ul className="mt-3 space-y-2 text-[14px] font-medium text-[#0B1D26]">
            <li><a href="#engine" className="hover:text-[#0D9488]">Engine</a></li>
            <li><a href="#features" className="hover:text-[#0D9488]">Features</a></li>
            <li><a href="#browser" className="hover:text-[#0D9488]">Browser flow</a></li>
            <li><a href="#codebase" className="hover:text-[#0D9488]">Codebase</a></li>
          </ul>
        </div>

        <div>
          <div className="text-[12px] font-semibold text-[#647D89]">Links</div>
          <ul className="mt-3 space-y-2 text-[14px] font-medium text-[#0B1D26]">
            <li>
              <a
                href={VERNO_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#0D9488]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub repo</span>
              </a>
            </li>
            <li>
              <a
                href={VERNO_RELEASES_URL}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#0D9488]"
              >
                Releases
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Sunlit Coral-Island tropical beach cove anchoring the footer (echoing devrangga.dev's illustrated footer) */}
      <div className="relative h-[240px] w-full overflow-hidden sm:h-[320px] lg:h-[380px]">
        <img
          src="/footer-cove.jpg"
          alt="Sunny turquoise tropical cove with soft white foam waves and palm trees"
          className="h-full w-full object-cover object-bottom"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white via-white/75 to-transparent"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0">
          <BrightWaves
            backColor="rgba(255, 255, 255, 0.2)"
            midColor="rgba(56, 189, 248, 0.14)"
            frontColor="rgba(255, 255, 255, 0.34)"
            heightClass="h-10 sm:h-14"
          />
        </div>
      </div>
    </footer>
  )
}
