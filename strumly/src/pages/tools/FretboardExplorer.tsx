import { useState } from 'react';
import { Fretboard } from '../../components/Fretboard';
import { NOTE_NAMES, SCALES, scaleNotes, midiToFreq } from '../../lib/music';
import { playMidi } from '../../lib/audio';
import { useStore } from '../../lib/store';

export function FretboardExplorer() {
  const [root, setRoot] = useState('A');
  const [scale, setScale] = useState('pentMinor');
  const [mode, setMode] = useState<'scale' | 'notes' | 'blank'>('scale');
  const [range, setRange] = useState<[number, number]>([0, 12]);
  const markToolUsed = useStore((s) => s.markToolUsed);
  const rootIdx = NOTE_NAMES.indexOf(root as (typeof NOTE_NAMES)[number]);
  const set = scaleNotes(root, scale);
  const notes = SCALES[scale].intervals.map((i) => NOTE_NAMES[(rootIdx + i) % 12]);

  const playScale = () => {
    markToolUsed('fretboard');
    const base = 45 + ((rootIdx - 9 + 12) % 12); // start near A2
    [...SCALES[scale].intervals, 12].forEach((iv, k) => playMidi(base + iv, k * 0.28, 0.6));
  };

  return (
    <div className="space-y-4">
      <div className="card p-4 flex flex-wrap gap-3 items-center">
        <div className="inline-flex rounded-xl bg-surface2 p-1 gap-1">
          {([['scale', 'Scales'], ['notes', 'All notes'], ['blank', 'Blank']] as const).map(([v, l]) => <button key={v} onClick={() => setMode(v)} className={`px-3 py-1.5 rounded-lg text-sm font-bold ${mode === v ? 'bg-surface shadow-soft' : 'text-muted'}`}>{l}</button>)}
        </div>
        {mode === 'scale' && (
          <>
            <select value={root} onChange={(e) => setRoot(e.target.value)} className="input w-auto font-bold">{NOTE_NAMES.map((n) => <option key={n} value={n}>{n}</option>)}</select>
            <select value={scale} onChange={(e) => setScale(e.target.value)} className="input w-auto font-bold">{Object.entries(SCALES).map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}</select>
            <button onClick={playScale} className="btn-secondary !py-2">▶ Play scale</button>
          </>
        )}
        <div className="flex items-center gap-2 lg:ml-auto text-sm font-bold text-muted">Frets
          <select value={range.join('-')} onChange={(e) => setRange(e.target.value.split('-').map(Number) as [number, number])} className="input w-auto">
            <option value="0-12">0–12</option><option value="0-5">0–5</option><option value="3-8">3–8</option><option value="5-10">5–10</option><option value="7-12">7–12</option><option value="12-17">12–17</option><option value="0-15">0–15</option>
          </select>
        </div>
      </div>
      <div className="card p-4">
        <Fretboard from={range[0]} to={range[1]} compact={range[1] - range[0] > 9} showNotes={mode === 'notes'} inScale={mode === 'scale' ? (c) => set.has(c) : undefined} rootClass={mode === 'scale' ? rootIdx : undefined} />
        <div className="text-xs text-muted font-semibold mt-2">Tap any position to hear the note. {mode === 'scale' && <>Orange = root, purple = scale tones.</>}</div>
      </div>
      {mode === 'scale' && (
        <div className="grid md:grid-cols-2 gap-4">
          <div className="card p-5">
            <div className="label">{root} {SCALES[scale].name}</div>
            <div className="flex gap-2 flex-wrap mt-2">{notes.map((n, i) => <button key={n} onClick={() => playMidi(57 + ((NOTE_NAMES.indexOf(n as (typeof NOTE_NAMES)[number]) - 9 + 12) % 12), 0, 0.8)} className={`chip text-sm ${i === 0 ? 'bg-brand-orange text-white' : 'bg-brand-purple/15 text-brand-purple dark:text-brand-yellow'}`}>{n}</button>)}</div>
            <div className="text-xs text-muted font-semibold mt-3">Intervals: {SCALES[scale].intervals.map((i) => ['R', '♭2', '2', '♭3', '3', '4', '♭5', '5', '♭6', '6', '♭7', '7'][i]).join(' – ')}</div>
            <div className="text-xs text-muted font-semibold mt-1">Root frequency (A-string octave): {midiToFreq(45 + ((rootIdx - 9 + 12) % 12)).toFixed(1)} Hz</div>
          </div>
          <div className="card p-5 text-sm font-semibold text-ink/90">
            <div className="font-extrabold mb-1">About this scale</div>
            <p>{SCALE_NOTES[scale]}</p>
          </div>
        </div>
      )}
    </div>
  );
}

const SCALE_NOTES: Record<string, string> = {
  major: 'The foundation of Western harmony. Bright and resolved. Every mode and most chords are built from it.',
  minor: 'The relative minor of the major scale (same notes starting on the 6th degree). Sad, serious or dramatic.',
  pentMajor: 'Five notes, no half steps – nothing clashes. Country, folk and happy pop solos live here.',
  pentMinor: 'The guitarist\'s home. Rock, blues and metal solos are built on these five notes. Learn box 1 at fret 5 for A minor.',
  blues: 'Minor pentatonic plus the ♭5 "blue note". Slide through it rather than landing on it.',
  dorian: 'Minor with a raised 6th. Jazzy, funky and cool (think Santana, Miles Davis).',
  phrygian: 'Minor with a ♭2. Spanish and flamenco flavour; also metal.',
  lydian: 'Major with a ♯4. Dreamy, floating, film-score magic.',
  mixolydian: 'Major with a ♭7. The sound of blues-rock and dominant 7th chords.',
  locrian: 'Diminished, unstable, rarely used as a home key. Works over half-diminished chords.',
  harmMinor: 'Natural minor with a raised 7th. Classical, neo-classical metal and Middle-Eastern colours.',
};
