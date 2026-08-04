import { METADATA, PLACEHOLDER, TRACKS } from "@/lib/content";

function Value({ children }: { children: string }) {
  return children ? (
    <dd className="dl__value">{children}</dd>
  ) : (
    <dd className="dl__value dl__value--todo">{PLACEHOLDER}</dd>
  );
}

export default function Credits() {
  return (
    <section className="section">
      <h2 className="section__head meta">Credits</h2>

      <div className="credits">
        <div>
          <h3 className="credits__sub meta">Release</h3>
          <dl className="dl">
            {METADATA.map((row) => (
              <div className="dl__row" key={row.label}>
                <dt className="dl__label">{row.label}</dt>
                <Value>{row.value}</Value>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="credits__sub meta">Songs</h3>
          <ol className="credits__tracks">
            {TRACKS.map((track) => (
              <li className="credit" key={track.src}>
                <p className="credit__title">
                  <span className="num credit__n">
                    {String(track.n).padStart(2, "0")}
                  </span>{" "}
                  {track.title}
                </p>
                <dl className="dl">
                  <div className="dl__row">
                    <dt className="dl__label">Composer</dt>
                    <Value>{track.composer}</Value>
                  </div>
                  <div className="dl__row">
                    <dt className="dl__label">Lyricist</dt>
                    <Value>{track.lyricist}</Value>
                  </div>
                  <div className="dl__row">
                    <dt className="dl__label">ISRC</dt>
                    <Value>{track.isrc}</Value>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
