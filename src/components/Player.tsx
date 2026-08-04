"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Highlight, PauseGlyph, PlayGlyph, Ring, Rule, SkipGlyph } from "./Drawn";
import { wobbleLine } from "@/lib/wobble";
import { RELEASE, TRACKS } from "@/lib/content";

function clock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function Player() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(TRACKS[0].duration);

  const track = TRACKS[index];
  const scrubPath = useMemo(() => wobbleLine(91, 26, 0.9), []);
  const progress = duration > 0 ? Math.min(time / duration, 1) : 0;

  // Changing `index` swaps the <audio src>, and playback has to wait for React
  // to commit that swap — hence an effect rather than the click handler. The
  // ref keeps it from firing on mount (StrictMode runs mount effects twice).
  const wantsAudio = useRef(false);
  useEffect(() => {
    if (!wantsAudio.current) return;
    setTime(0);
    setDuration(TRACKS[index].duration);
    audioRef.current?.play().catch(() => {});
  }, [index]);

  const play = useCallback(
    (i: number) => {
      wantsAudio.current = true;
      setStarted(true);
      if (i !== index) {
        setIndex(i);
        return;
      }
      const audio = audioRef.current;
      if (!audio) return;
      if (audio.paused) audio.play().catch(() => {});
      else audio.pause();
    },
    [index],
  );

  const toggle = useCallback(() => play(index), [index, play]);

  const step = useCallback(
    (delta: number) => {
      const next = index + delta;
      if (next < 0 || next >= TRACKS.length) return;
      wantsAudio.current = true;
      setStarted(true);
      setIndex(next);
    },
    [index],
  );

  const seek = (fraction: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration)) return;
    audio.currentTime = fraction * audio.duration;
    setTime(audio.currentTime);
  };

  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title,
      artist: RELEASE.artist,
      artwork: [{ src: "/art/cover-512.png", sizes: "512x512", type: "image/png" }],
    });
    navigator.mediaSession.setActionHandler("previoustrack", () => step(-1));
    navigator.mediaSession.setActionHandler("nexttrack", () => step(1));
  }, [track.title, step]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.code !== "Space" || target?.closest("input, button, a")) return;
      event.preventDefault();
      toggle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  return (
    <>
      <ol className="tracks">
        {TRACKS.map((t, i) => {
          const active = started && i === index;
          return (
            <li key={t.src}>
              <Rule seed={t.n * 13} />
              <button
                className="track"
                data-active={active}
                onClick={() => (active ? toggle() : play(i))}
                aria-pressed={active && playing}
              >
                <span className="track__n num" aria-hidden>
                  {String(t.n).padStart(2, "0")}
                </span>
                <span>
                  <span className="track__title">
                    {active && <Highlight seed={t.n * 29} />}
                    {t.title}
                  </span>
                  {t.note && <span className="track__note">{t.note}</span>}
                </span>
                <span className="track__time num">
                  {clock(active ? duration : t.duration)}
                </span>
              </button>
            </li>
          );
        })}
        <li>
          <Rule seed={404} />
        </li>
      </ol>

      <div className="bar">
        <Rule seed={77} />
        <div className="bar__inner">
          <div className="transport">
            <button
              className="tbtn"
              onClick={() => step(-1)}
              disabled={index === 0}
              aria-label="Previous track"
            >
              <SkipGlyph back />
            </button>
            <button
              className="tbtn tbtn--main"
              onClick={toggle}
              aria-label={playing ? "Pause" : "Play"}
            >
              <Ring seed={playing ? 21 : 5} />
              {playing ? <PauseGlyph /> : <PlayGlyph />}
            </button>
            <button
              className="tbtn"
              onClick={() => step(1)}
              disabled={index === TRACKS.length - 1}
              aria-label="Next track"
            >
              <SkipGlyph />
            </button>
          </div>

          <div className="now">
            <div className="now__title">
              <span className="num" style={{ color: "var(--ink-45)" }}>
                {String(track.n).padStart(2, "0")}
              </span>{" "}
              {track.title}
            </div>
            <div className="scrub">
              <svg viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden>
                <clipPath id="scrub-clip" clipPathUnits="objectBoundingBox">
                  <rect x="0" y="-1" width={progress} height="3" />
                </clipPath>
                <path
                  className="scrub__base"
                  d={scrubPath}
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  className="scrub__played"
                  d={scrubPath}
                  clipPath="url(#scrub-clip)"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <input
                className="scrub__input"
                type="range"
                min={0}
                max={1000}
                step={1}
                value={Math.round(progress * 1000)}
                onChange={(e) => seek(Number(e.target.value) / 1000)}
                aria-label={`Seek within ${track.title}`}
                aria-valuetext={`${clock(time)} of ${clock(duration)}`}
              />
            </div>
          </div>

          <div className="times num">
            <span>{clock(time)}</span>
            <span aria-hidden style={{ color: "var(--ink-20)" }}>/</span>
            <span>{clock(duration)}</span>
          </div>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        onPlay={() => {
          setStarted(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => {
          if (index < TRACKS.length - 1) setIndex(index + 1);
          else setPlaying(false);
        }}
      />
    </>
  );
}
