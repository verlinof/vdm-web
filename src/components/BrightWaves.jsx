export default function BrightWaves({
  topColor = 'transparent',
  backColor = 'rgba(20, 184, 166, 0.28)',
  midColor = 'rgba(56, 189, 248, 0.34)',
  frontColor = '#ffffff',
  heightClass = 'h-16 sm:h-24',
}) {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden leading-none"
      style={{ backgroundColor: topColor }}
    >
      <div className={`relative w-full ${heightClass}`}>
        {/* Back swell — seamless 2-cycle loop (0..1440 repeated identically at 1440..2880) */}
        <svg
          className="wave-slide-slow absolute bottom-0 left-0 h-full w-[200%]"
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,56 C240,16 480,96 720,56 C960,16 1200,96 1440,56 C1680,16 1920,96 2160,56 C2400,16 2640,96 2880,56 L2880,120 L0,120 Z"
            fill={backColor}
          />
        </svg>

        {/* Mid current — opposite seamless loop with slight vertical lift */}
        <svg
          className="wave-slide-mid absolute bottom-0 left-0 h-[92%] w-[200%]"
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,66 C240,108 480,24 720,66 C960,108 1200,24 1440,66 C1680,108 1920,24 2160,66 C2400,108 2640,24 2880,66 L2880,120 L0,120 Z"
            fill={midColor}
          />
        </svg>

        {/* Front foam crest — faster seamless loop with subtle white sheen */}
        <svg
          className="wave-slide-fast absolute -bottom-px left-0 h-[76%] w-[200%]"
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,78 C240,40 480,114 720,78 C960,40 1200,114 1440,78 C1680,40 1920,114 2160,78 C2400,40 2640,114 2880,78 L2880,120 L0,120 Z"
            fill={frontColor}
          />
          <path
            d="M0,78 C240,40 480,114 720,78 C960,40 1200,114 1440,78 C1680,40 1920,114 2160,78 C2400,40 2640,114 2880,78"
            fill="none"
            stroke="rgba(255, 255, 255, 0.55)"
            strokeWidth="3"
          />
        </svg>
      </div>
    </div>
  )
}
