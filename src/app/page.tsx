import Player from "@/components/Player";
import Credits from "@/components/Credits";
import { PLACEHOLDER, RELEASE, STREAMING } from "@/lib/content";

export default function Home() {
  return (
    <main className="shell">
      <header className="masthead">
        <span className="meta">{RELEASE.eyebrow}</span>
        <span className="meta masthead__sign">
          Official release: {RELEASE.releaseDate || PLACEHOLDER}
        </span>
      </header>

      <div className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="hero__cover"
          src="/art/cover.svg"
          alt={`Cover drawing for ${RELEASE.title}: a smiling sun above two mountains and a river`}
        />
        <div>
          <p className="hero__artist meta">{RELEASE.artist}</p>
          <h1 className="hero__title">{RELEASE.title}</h1>
          <p className="hero__blurb">{RELEASE.blurb}</p>
          <ul className="facts">
            {RELEASE.facts.map((fact) => (
              <li key={fact} className="meta">
                {fact}
              </li>
            ))}
          </ul>
          {STREAMING.length > 0 && (
            <ul className="streaming">
              {STREAMING.map((service) => (
                <li key={service.url}>
                  <a href={service.url}>{service.name}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <Player />

      <Credits />

      <footer className="foot">
        <p className="foot__notice">{RELEASE.notice}</p>
        <div className="foot__contact">
          <a className="meta" href={`mailto:${RELEASE.contactEmail}`}>
            {RELEASE.contactEmail}
          </a>
          <form action="/api/logout" method="post">
            <button className="meta" type="submit">
              Sign out
            </button>
          </form>
        </div>
      </footer>
    </main>
  );
}
