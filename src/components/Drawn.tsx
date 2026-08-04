import { highlighterBlob, wobbleCircle, wobbleLine } from "@/lib/wobble";

/** A marker-pen rule. Stands in for every horizontal border on the site. */
export function Rule({ seed = 1, className = "" }: { seed?: number; className?: string }) {
  return (
    <svg
      className={`drawn-rule ${className}`}
      viewBox="0 0 100 8"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path d={wobbleLine(seed)} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** The ring around the transport buttons. */
export function Ring({ seed = 7 }: { seed?: number }) {
  return (
    <svg className="drawn-ring" viewBox="0 0 100 100" aria-hidden>
      <path d={wobbleCircle(seed)} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** The one piece of colour in the whole design: marks the track that's playing. */
export function Highlight({ seed = 3 }: { seed?: number }) {
  return (
    <svg
      className="drawn-highlight"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path d={highlighterBlob(seed)} />
    </svg>
  );
}

export function PlayGlyph() {
  return (
    <svg className="glyph" viewBox="0 0 24 24" aria-hidden>
      <path d="M8.4 5.2 C 8.2 10 8.3 14.6 8.5 18.9 L 18.6 12.2 Z" />
    </svg>
  );
}

export function PauseGlyph() {
  return (
    <svg className="glyph glyph--stroke" viewBox="0 0 24 24" aria-hidden>
      <path d="M9.4 5.6 C 9.1 10 9.2 14.4 9.5 18.6" vectorEffect="non-scaling-stroke" />
      <path d="M15 5.4 C 14.7 10 14.9 14.6 15.1 18.7" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function SkipGlyph({ back = false }: { back?: boolean }) {
  return (
    <svg
      className="glyph"
      viewBox="0 0 24 24"
      aria-hidden
      style={back ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M6.6 6.1 C 6.4 10.2 6.5 14 6.7 17.9 L 15.4 12.1 Z" />
      <path
        className="glyph__bar"
        d="M18 5.9 C 17.7 10 17.8 14.2 18.1 18.1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
