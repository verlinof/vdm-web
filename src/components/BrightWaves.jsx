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
        <svg
          className="wave-slide-slow absolute bottom-0 left-0 h-full w-[200%]"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,52 C180,14 360,96 540,52 C720,10 900,96 1080,52 C1260,14 1360,72 1440,52 L1440,120 L0,120 Z"
            fill={backColor}
          />
        </svg>
        <svg
          className="wave-slide-fast absolute bottom-0 left-0 h-full w-[200%]"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,68 C220,108 460,24 720,66 C980,108 1220,24 1440,68 L1440,120 L0,120 Z"
            fill={midColor}
          />
        </svg>
        <svg
          className="wave-slide-fast absolute -bottom-px left-0 h-[78%] w-[200%]"
          style={{ animationDuration: '14s' }}
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,82 C260,42 520,116 780,76 C1040,36 1260,110 1440,82 L1440,120 L0,120 Z"
            fill={frontColor}
          />
        </svg>
      </div>
    </div>
  )
}
