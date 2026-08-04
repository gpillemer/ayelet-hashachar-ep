# Ayelet HaShachar — private listening page

A one-page, passcode-protected player for sending the EP to publishers. Five
tracks, streamed in sequence. Nothing is reachable without the passcode — not
the page, not the mp3s.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The local passcode is in `.env.local`
(`morning-star` unless you've changed it).

## Deploy to Vercel

1. Push this folder to a Git repo (GitHub, GitLab, Bitbucket).
2. On [vercel.com/new](https://vercel.com/new), import the repo. Vercel detects
   Next.js — leave the build settings alone.
3. Before you click Deploy, add two environment variables:

   | Name            | Value                                                   |
   | --------------- | ------------------------------------------------------- |
   | `SITE_PASSWORD` | The passcode you give publishers.                       |
   | `AUTH_SECRET`   | A long random string. `openssl rand -base64 32` will do. |

   Set both for Production, Preview and Development.
4. Deploy, then send the URL and the passcode in the same email.

Changing `AUTH_SECRET` later signs everyone out — useful if a link gets passed
around further than you meant.

The mp3s live in `public/audio/` and travel with the repo (~30 MB total), so
there's nothing else to upload.

## Editing the page

Everything a publisher reads is in `src/lib/content.ts`: the release fields, the
blurb, the facts row, the track list, the per-song credits, the contact address,
the notice at the foot, and the login copy.

Anything left as `""` renders as _To confirm_ in muted ink rather than
disappearing. That's deliberate — the page doubles as the credit checklist you're
asking people to confirm.

Everything is currently filled in from the Ditto entry: release fields
(type, date, label, genre, language, UPC, copyright), track titles, ISRCs, and the
`composer` and `lyricist` for each song. Those are the credits a publisher is
being asked to confirm, so they're the only per-track credits shown — performer
and engineer roles are on Ditto but aren't what this page is for. Where a song
has more than one composer, list them comma-separated in the one field.

`RELEASE.label`, `distributor`, `language` and the ℗/© lines are already filled
in; change them if any are wrong. Each track also has an optional `note` — a
one-liner under the title in the track list, hidden when it's `""`.

## After the EP is out

Two changes turn this from a private player into a public signpost:

1. Fill in `STREAMING` in `content.ts` with the official pages:

   ```ts
   export const STREAMING = [
     { name: "Spotify", url: "https://…" },
     { name: "Apple Music", url: "https://…" },
     { name: "YouTube Music", url: "https://…" },
   ];
   ```

   They appear under the blurb.

2. Decide what to do with the passcode. Removing `SITE_PASSWORD` from Vercel
   breaks the login route on purpose — nobody can get in at all. To open the page
   up properly, delete `src/proxy.ts` and redeploy, and take the audio out of
   `public/` if you no longer want to stream the full tracks yourself. Also
   remove the noindex in `src/app/layout.tsx` and the `Disallow` in
   `public/robots.txt` so it can be found.

   Until then, leave both alone.

## Changing the tracks

Drop new mp3s in `public/audio/`, then point `TRACKS` at them. To re-export from
the wav masters:

```bash
ffmpeg -i "00_Hineh Zebah MAIN.wav" -codec:a libmp3lame -b:a 192k public/audio/00-hineh-zebah.mp3
```

The `duration` in `content.ts` is only a placeholder for the moment before the
audio metadata loads — the player replaces it with the real length once the file
is open. Round seconds are fine.

## How the passcode works

- `src/proxy.ts` runs on every request except the login page and the cover art,
  and checks for a signed session cookie. No cookie, no page — and a direct
  request for an mp3 gets a flat 404 rather than a redirect.
- `POST /api/login` compares the submitted passcode against `SITE_PASSWORD` in
  constant time, then sets an HMAC-signed cookie that lasts 30 days. The cookie
  holds only an expiry and a signature.
- Login attempts are throttled to 10 per 15 minutes per IP, per serverless
  instance.

This keeps the recordings out of search results and unreachable by anyone who
wasn't given the passcode. It is not DRM: anyone who gets in can record what they
hear, or forward the link and the passcode.

What it does do is make the sharing demonstrably private and limited rather than
a public release — which matters, because a passcode is not a licence. If you'd
rather not host the audio yourself at all before release, the alternative is a
private SoundCloud playlist with a secret link, embedded here in place of the
player. Same page, same framing, one less thing you're streaming directly.

## Design

The cover is one black marker on white paper, so the page is too. Every rule,
ring and scrubber is a drawn stroke generated in `src/lib/wobble.ts` rather than
a CSS border. The only colour in the design is the highlighter that marks
whichever track is playing.
