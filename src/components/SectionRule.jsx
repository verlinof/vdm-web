export function SectionRule({ index, label, dark = false }) {
  return (
    <div className="relative">
      <div
        className={`h-px w-full ${dark ? 'bg-white/12' : 'bg-[#E6EEF1]'}`}
      />
      <div className="mx-auto flex max-w-[1360px] items-center justify-between px-6 py-4 sm:px-10">
        <div
          className={`flex items-center gap-2.5 text-xs font-medium sm:text-[13px] ${
            dark ? 'text-[#9CC0CE]' : 'text-[#526A76]'
          }`}
        >
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rotate-45 bg-[#FF6B4A]"
          />
          <span>{label}</span>
        </div>
        <span
          className={`font-[var(--font-pixelify)] text-sm tracking-wide ${
            dark ? 'text-[#7DA4B5]' : 'text-[#6A838F]'
          }`}
          style={{ fontFamily: 'var(--font-pixelify), ui-monospace, monospace' }}
        >
          {index}
        </span>
      </div>
    </div>
  )
}

export function GridNodes() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none mx-auto hidden max-w-[1360px] px-6 sm:px-10 lg:block"
    >
      <div className="relative grid h-0 grid-cols-4">
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={`absolute -top-[3px] h-[7px] w-[7px] border border-[#C6D8DE] bg-white ${
              i === 4 ? 'right-0' : ''
            }`}
            style={i < 4 ? { left: `${i * 25}%`, transform: 'translateX(-3px)' } : { transform: 'translateX(3px)' }}
          />
        ))}
      </div>
    </div>
  )
}
