import { VERNO_AUTHOR_URL, VERNO_RELEASES_URL, VERNO_REPO_URL } from '@/data/verno'
import GitHubIcon from './GitHubIcon'
import SkyMist from './SkyMist'

export default function Footer() {
  return (
    <footer className="relative isolate w-full overflow-hidden bg-white pt-14">
      {/* Interactive grainy sunset/coastal mist bleeding up behind footer links */}
      <SkyMist variant="sunset" />

      <div className="relative z-20 mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-6 pb-10 sm:grid-cols-2 sm:px-10 sm:pb-12 lg:grid-cols-4">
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
            <span className="rounded-md border border-[#CFE4EC] bg-[#EEF8FC] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#0284C7]">
              VDM
            </span>
          </div>
          <p className="mt-3.5 max-w-sm text-[17px] leading-[1.35] font-medium tracking-[-0.015em] text-[#4E646F]">
            <span className="text-[#0B1D26]">Calm on the </span>
            <span
              className="text-[22px] font-normal italic text-[#0D9488]"
              style={{ fontFamily: 'var(--font-instrument-serif), Georgia, serif' }}
            >
              surface.
            </span>{' '}
            <span className="font-semibold text-[#0284C7]">Fast</span>{' '}
            <span>underneath.</span>
          </p>
          <p className="mt-4 text-[12px] text-[#607783]">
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
          <div className="text-[12px] font-semibold text-[#5C737F]">Explore</div>
          <ul className="mt-3 space-y-2 text-[14px] font-medium text-[#0B1D26]">
            <li><a href="#engine" className="hover:text-[#0D9488]">Engine</a></li>
            <li><a href="#features" className="hover:text-[#0D9488]">Features</a></li>
            <li><a href="#browser" className="hover:text-[#0D9488]">Browser flow</a></li>
            <li><a href="#setup" className="hover:text-[#0D9488]">Install guide</a></li>
          </ul>
        </div>

        <div>
          <div className="text-[12px] font-semibold text-[#5C737F]">Links</div>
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

      {/* Compact transparent PNG cove right beneath footer text with soft top dissolve */}
      <div className="pointer-events-none relative z-10 -mt-2 h-[260px] w-full overflow-hidden sm:-mt-4 sm:h-[330px] lg:-mt-6 lg:h-[390px]">
        <img
          src="/footer-cove.png"
          alt="Sunny turquoise tropical cove with soft white foam waves and palm trees"
          className="h-full w-full object-cover object-bottom [mask-image:linear-gradient(to_bottom,transparent_0%,#000_26%)]"
        />
      </div>
    </footer>
  )
}
