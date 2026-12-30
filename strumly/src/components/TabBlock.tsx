import { useState } from 'react';
import { playNote } from '../lib/audio';
import { useStore } from '../lib/store';

/** Parse 6-line tab into columns of events {string, fret} */
export function parseTab(lines: string[]) {
  const len = Math.max(...lines.map((l) => l.length));
  const cols: { string: number; fret: number }[][] = [];
  for (let i = 0; i < len; i++) {
    const col: { string: number; fret: number }[] = [];
    lines.forEach((line, si) => {
      const ch = line[i];
      if (ch && /\d/.test(ch)) {
        // handle two-digit frets
        const prev = line[i - 1];
        if (prev && /\d/.test(prev)) return; // second digit already consumed
        const next = line[i + 1];
        const fret = next && /\d/.test(next) ? parseInt(ch + next, 10) : parseInt(ch, 10);
        col.push({ string: si + 1, fret });
      }
    });
    cols.push(col);
  }
  return cols;
}

export function TabBlock({ tab, label, bpm = 80, highlight }: { tab: string[]; label?: string; bpm?: number; highlight?: number }) {
  const [cursor, setCursor] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const soundOn = useStore((s) => s.soundOn);
  const names = ['e', 'B', 'G', 'D', 'A', 'E'];

  const play = async () => {
    if (playing) return;
    setPlaying(true);
    const cols = parseTab(tab);
    const step = 60 / bpm / 2; // each char = eighth note
    let t = 0;
    const timers: number[] = [];
    cols.forEach((col, i) => {
      if (tab[0][i] === '|') return;
      timers.push(window.setTimeout(() => {
        setCursor(i);
        if (soundOn) col.forEach((n) => playNote(n.string, n.fret));
      }, t * 1000));
      t += step;
    });
    timers.push(window.setTimeout(() => { setPlaying(false); setCursor(-1); }, t * 1000 + 300));
  };

  return (
    <div className="card p-3 sm:p-4 overflow-hidden">
      <div className="flex items-center justify-between mb-2 gap-2">
        <div className="font-semibold text-sm">{label ?? 'Tab'}</div>
        <button onClick={play} disabled={playing} className="btn-ghost !py-1 !px-3 text-xs">{playing ? '▶ Playing…' : '▶ Play'} <span className="text-muted">{bpm} bpm</span></button>
      </div>
      <div className="overflow-x-auto">
        <pre className="font-mono text-[13px] leading-5 inline-block min-w-full">
          {tab.map((line, si) => (
            <div key={si} className="whitespace-pre flex">
              <span className="text-muted w-5 inline-block">{names[si]}</span>
              <span className="text-muted">|</span>
              {line.split('').map((ch, ci) => (
                <span key={ci} className={`${ci === cursor || (cursor < 0 && ci === highlight) ? 'bg-tint text-white rounded-sm' : /\d/.test(ch) ? 'text-tint font-bold' : 'text-muted/70'}`}>{ch}</span>
              ))}
              <span className="text-muted">|</span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}
