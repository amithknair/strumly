# Strumly — Learn. Practice. Play.

An interactive, gamified guitar-learning web app that takes a complete beginner to an advanced player through a structured curriculum, hands-on exercises, assessments and daily practice.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173. `npm run build` produces a static bundle in `dist/`.

## What's inside

- **Onboarding** – experience, guitar type, goals, daily commitment, and a placement check for non-beginners (foundations are never skipped without assessment).
- **Learn** – 5 levels → 25 modules → 100 lessons, each with illustrated content (chord diagrams, fretboards, tab, staff notation, strum patterns) and interactive exercises, plus a module assessment (60% knowledge, 40% practical, 80% to pass). Modules and lessons unlock sequentially.
- **Exercise types** – knowledge quiz, chord recognition, chord builder, fretboard note finder, strum-pattern tapper, beat tapper, one-minute chord changes, tab play-along with metronome and self-rating, interval and chord-quality ear training.
- **Practice** – an auto-built daily routine sized to the learner's minutes goal and level, a drill library by category, and a custom routine builder.
- **Games** (inside Practice) – five mini-games (Chord Flash, Fret Finder, Rhythm Hero, Ear Master, Chord Builder) with personal bests and a deterministic daily challenge with bonus XP.
- **Progress** (inside Profile) – XP, 16 learner levels, streaks, 30 badges, practice heat-map and curriculum milestones.
- **Guitar Tools** – microphone chromatic tuner, metronome (time signatures, subdivisions, tap tempo, speed trainer), chord library with playable diagrams, fretboard/scale explorer.
- **Profile** – preferences (daily goal, goals, guitar, handedness which flips all diagrams, start level), light/dark/auto theme, sound toggle, activity history, JSON export and reset.

All audio is synthesised with the Web Audio API (plucked-string model, clicks, blips). Progress is stored locally in the browser via a persisted Zustand store; nothing leaves the device.

## Stack

Vite · React 19 · TypeScript (strict) · Tailwind CSS 3 · React Router 7 · Zustand 5.

## Project layout

```
src/
  lib/        types, music theory helpers, Web Audio engine, gamification rules, store
  data/       curriculum (level1–5), chords, drills, challenges
  components/ shared UI, ChordDiagram, Fretboard, TabBlock, StrumPattern, Layout, exercises/
  pages/      Onboarding, Home, Learn, ModulePage, LessonPage, AssessmentPage,
              Practice (+ games/), Achievements (Progress), Tools + tools/, Profile
```

## Microphone feedback (optional)

Every exercise except plain multiple-choice quizzes can listen to your guitar. Turn it on with the Mic chip in an exercise header or under Profile → Microphone. `src/lib/listen.ts` runs autocorrelation pitch detection, a 12-bin chroma for chord matching and energy-based onset detection, all in the browser; nothing is recorded or uploaded.

| Exercise | What the mic does |
| --- | --- |
| Find the note, staff reading | Play the note; pitch is checked (any string) |
| Build the chord, chord recognition | Strum the chord; chroma is matched against the candidate shapes |
| Chord changes | A strum that sounds like the next chord counts as a clean change |
| Strumming and timing | Each attack counts as a tap and is graded against the beat (use headphones) |
| Play along (tab) | Follow mode walks through the tab note by note and reports accuracy |
| Ear training | Play the interval or a chord of the same quality back |

## Songs

The Songs tab ships a library of traditional and public-domain songs with full lyrics and chords, so they can be printed in the app legally. Searching a title that is not on the device offers an internet lookup (MusicBrainz, metadata only) that prefills the add sheet. Any other song can be added by pasting its chord sheet (chords over lyrics, or inline `[G]brackets`); Strumly parses it into a sheet with diagrams, transposing, drills built from the song's own chord changes, and a metronome-driven play-along that grades each strum with the microphone. The song page is a calm reading layout: a nav bar with pin and an options menu (transpose, lyric size, lists, remove), a card listing the chords as tappable names with a Simplified or Original switch, a level dropdown and auto-scroll on one row, the sheet on the page itself, and Practice and Play along pinned above the tab bar. Play along opens the player, which shows the current chord’s tab with the beat highlighted. The level is a dropdown at the top of the song page, remembered across songs, with three options: Beginner is a chord chart: chord names in bars separated by bar lines, lyrics small beneath, the down-strum pattern at the foot; Intermediate and Expert show guitar tablature on a six-string staff labelled e B G D A E, with the chord’s frets written once where it changes, the strum rhythm as notes (stems, beams, dots) under the staff, the stroke direction above and the beat count below. Songs can be pinned and grouped into named lists.

## Install on your phone (iOS and Android)

Strumly is a progressive web app: one build serves both platforms, installs from the browser, works offline and keeps all progress on the device. The live app is at **https://amithknair.github.io/strumly/** (published from this repository by GitHub Pages); open that address on the phone.

- **iPhone / iPad**: open the address in Safari, tap Share, then *Add to Home Screen*. The app opens full screen with its own icon; the microphone, sounds and offline use all work in the installed app (iOS 16.4 or later).
- **Android**: open the address in Chrome and accept the *Install app* prompt, or use the browser menu, *Install app*. 

Updates ship automatically: the next time the installed app is opened while online it picks up the new version. There is no 7-day expiry, no app store and no account.

## Deploying

`npm run build` produces `dist/`, a static site with the service worker, manifest and icons. Deploy it to any static host over HTTPS (required for the microphone and for installation):

- **Netlify / Cloudflare Pages**: build command `npm run build`, publish directory `dist`. The `_redirects` file routes deep links to the app.
- **GitHub Pages**: the workflow in `.github/workflows/deploy.yml` builds and publishes on every push to the default branch. Project pages live under `/<repo>/`, which the workflow passes as `VITE_BASE`; `404.html` handles deep links.
- **Anything else** (S3, nginx, a Raspberry Pi): serve `dist/` and send unknown paths to `index.html`.

To host under a sub-path yourself, build with `VITE_BASE=/sub/path/ npm run build`.

## Design

Minimal, Apple Human Interface Guidelines style: system font stack, iOS semantic colours (light and dark), inset grouped lists, a five-tab bottom bar (Today, Learn, Practice, Tools, Profile) and a single phone-width column that stays centred on desktop. Focused screens (lessons, assessments, practice sessions, games) hide the tab bar.
