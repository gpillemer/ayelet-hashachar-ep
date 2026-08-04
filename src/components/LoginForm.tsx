"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Rule } from "./Drawn";
import { LOGIN_COPY } from "@/lib/content";

export default function LoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (response.ok) {
        router.replace("/");
        router.refresh();
        return;
      }

      setError(response.status === 429 ? LOGIN_COPY.locked : LOGIN_COPY.wrong);
      setShakeKey((k) => k + 1);
      setPassword("");
    } catch {
      setError("Couldn't reach the server. Check your connection and try again.");
      setShakeKey((k) => k + 1);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="gate">
      <div className="gate__card" key={shakeKey}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="gate__cover"
          src="/art/cover.svg"
          alt="A smiling sun above two mountains and a river"
        />
        <h1 className="gate__title">{LOGIN_COPY.heading}</h1>
        <p className="gate__prompt">{LOGIN_COPY.prompt}</p>

        <form onSubmit={submit} className={error ? "shake" : undefined}>
          <div className="field">
            <label className="meta" htmlFor="passcode">
              {LOGIN_COPY.label}
            </label>
            <input
              id="passcode"
              name="password"
              type="password"
              autoComplete="current-password"
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "passcode-error" : undefined}
            />
            <Rule seed={12} />
          </div>

          {error && (
            <p className="gate__error" id="passcode-error" role="alert">
              <mark>{error}</mark>
            </p>
          )}

          <button className="gate__submit" type="submit" aria-busy={busy}>
            {LOGIN_COPY.submit}
            <Rule seed={44} />
          </button>
        </form>
      </div>
    </main>
  );
}
