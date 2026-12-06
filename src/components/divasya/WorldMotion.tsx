import type { MotionTheme } from "./divasya-adventures";

/** Lightweight animated line artwork: no network requests or animation runtime. */
export function WorldMotion({ theme, className = "" }: { theme: MotionTheme; className?: string }) {
  return (
    <div className={`world-motion world-motion--${theme} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 240 240" fill="none">
        {theme === "wisdom" ? <>
          <g className="motion-wheel"><circle cx="120" cy="120" r="83" /><circle cx="120" cy="120" r="71" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M120 37v20m-4-16 4-4 4 4" transform={`rotate(${i * 30} 120 120)`} />)}</g>
          <g className="motion-draw"><path d="M67 139V95q27-9 53 5 26-14 53-5v44q-26-8-53 5-26-13-53-5Z" /><path d="M120 100v44m-42-37q17-3 29 3m-29 8q17-3 29 3m26-11q14-6 29-3m-29 14q14-6 29-3" /></g>
          <path className="motion-glint" d="m120 61 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" />
        </> : null}
        {theme === "feather" ? <>
          <g className="motion-feather"><path d="M72 204q27-78 76-153m-69 129Q42 93 126 40q56-22 63 28 2 80-110 112Z" /><path d="M85 163q-15-54 38-94 42-27 44 12-3 55-82 82Zm40-74q20-24 23-4 1 14-20 25-13-1-3-21Z" /><path d="m77 181 43-12m-30-14 48-15m-37-3 48-17m-38 0 49-22m-43 3 42-26" /></g>
          <path className="motion-glint" d="m54 62 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" />
        </> : null}
        {theme === "temple" ? <>
          <g className="motion-draw"><path d="M45 199h150M61 189h118v-17H61Zm14-17v-23h90v23m-77-23v-22h64v22m-54-22v-22h44v22m-35-22V85h26v20m-18-20V68h10v17m-5-17V46m-3 7h20l-20 9M111 189v-27h18v27" /><path d="M81 161h5m15 0h5m30 0h5m15 0h5m-62-23h5m32 0h5m-30-22h18" /></g>
          <g className="motion-rays"><path d="M39 127H23m35-37L46 78m149 49h17m-35-37 12-12M120 29V17" /></g>
        </> : null}
        {theme === "story" ? <>
          <g className="motion-book"><path d="M47 176V77q36-16 73 4 36-20 73-4v99q-38-15-73 4-36-19-73-4Z" /><path d="M120 81v99M60 94q24-7 47 4m-47 16q24-7 47 4m-47 16q24-7 47 4m-47 16q24-7 47 4m26-60q24-11 47-4m-47 24q24-11 47-4m-47 24q24-11 47-4" /></g>
          <path className="motion-glint" d="m159 39 3 10 10 3-10 3-3 10-3-10-10-3 10-3Z" />
        </> : null}
        {theme === "lotus" ? <>
          <g className="motion-lotus"><path d="M120 182q-50-46 0-115 50 69 0 115Zm0 0q-67-11-67-79 57 8 67 79Zm0 0q67-11 67-79-57 8-67 79Zm0 0q-71 14-90-36 54-15 90 36Zm0 0q71 14 90-36-54-15-90 36Z" /><path d="M73 197q47 13 94 0m-35-153-12-12-12 12" /></g>
          <path className="motion-glint" d="m186 53 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" />
        </> : null}
      </svg>
    </div>
  );
}