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

## Design

Minimal, Apple Human Interface Guidelines style: system font stack, iOS semantic colours (light and dark), inset grouped lists, a five-tab bottom bar (Today, Learn, Practice, Tools, Profile) and a single phone-width column that stays centred on desktop. Focused screens (lessons, assessments, practice sessions, games) hide the tab bar.
