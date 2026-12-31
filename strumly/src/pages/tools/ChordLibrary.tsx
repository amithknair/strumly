import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CHORDS, CHORD_LIST, type ChordShape } from '../../data/chords';
import { ChordDiagram } from '../../components/ChordDiagram';
import { useStore } from '../../lib/store';
import { strumChord } from '../../lib/audio';
import { noteNameAt } from '../../lib/music';
import { Modal } from '../../components/ui';

const QUALITIES: { v: ChordShape['quality'] | 'all'; l: string }[] = [
  { v: 'all', l: 'All' }, { v: 'major', l: 'Major' }, { v: 'minor', l: 'Minor' }, { v: 'dominant7', l: '7th' }, { v: 'major7', l: 'Maj7' }, { v: 'minor7', l: 'Min7' }, { v: 'sus', l: 'Sus' }, { v: 'add', l: 'Add' }, { v: 'power', l: 'Power' }, { v: 'dim', l: 'Dim' }, { v: 'aug', l: 'Aug' },
];

export function ChordLibrary() {
  const [q, setQ] = useState('');
  const [quality, setQuality] = useState<ChordShape['quality'] | 'all'>('all');
  const [onlyLearned, setOnlyLearned] = useState(false);
  const [params] = useSearchParams();
  const [open, setOpen] = useState<ChordShape | null>(() => { const c = params.get('c'); return c && CHORDS[c] ? CHORDS[c] : null; });
  const learned = useStore((s) => s.chordsLearned);
  const markToolUsed = useStore((s) => s.markToolUsed);
  const list = useMemo(() => CHORD_LIST.filter((c) => (quality === 'all' || c.quality === quality) && (!onlyLearned || learned.includes(c.id)) && (c.id + ' ' + c.name).toLowerCase().includes(q.toLowerCase())).sort((a, b) => a.difficulty - b.difficulty), [q, quality, onlyLearned, learned]);

  return (
    <div>
      <div className="card p-4 flex flex-col sm:flex-row gap-3 sm:items-center mb-4">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search chords (e.g. Am, sus, barre)…" className="input sm:max-w-xs" />
        <div className="flex gap-1.5 flex-wrap flex-1">{QUALITIES.map((o) => <button key={o.v} onClick={() => setQuality(o.v)} className={`chip ${quality === o.v ? 'bg-tint text-white' : 'bg-fill'}`}>{o.l}</button>)}</div>
        <label className="flex items-center gap-2 text-footnote font-semibold text-muted whitespace-nowrap"><input type="checkbox" checked={onlyLearned} onChange={(e) => setOnlyLearned(e.target.checked)} className="accent-tint w-4 h-4" />Learned only ({learned.length})</label>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3 text-ink">
        {list.map((c) => (
          <button key={c.id} onClick={() => { setOpen(c); markToolUsed('chords'); }} className={`card p-3 flex flex-col items-center hover:border-tint/50 transition relative ${learned.includes(c.id) ? 'border-sys-green/40' : ''}`}>
            {learned.includes(c.id) && <span className="absolute top-2 right-2 chip bg-sys-green/15 text-sys-green">✓</span>}
            <ChordDiagram chord={c} size={120} playable={false} />
            <div className="flex gap-0.5 mt-1">{Array.from({ length: 5 }).map((_, i) => <span key={i} className={`w-1.5 h-1.5 rounded-full ${i < c.difficulty ? 'bg-tint' : 'bg-line'}`} />)}</div>
          </button>
        ))}
        {list.length === 0 && <div className="col-span-full text-center text-muted font-semibold py-10">No chords match.</div>}
      </div>
      <Modal open={!!open} onClose={() => setOpen(null)} title={open?.name}>
        {open && (
          <div className="text-ink">
            <div className="flex justify-center"><ChordDiagram chord={open} size={220} /></div>
            <div className="grid grid-cols-2 gap-2 mt-3">
              <button onClick={() => strumChord(open, 'D')} className="btn-primary">▶ Strum</button>
              <button onClick={() => { const o = [6, 5, 4, 3, 2, 1]; let k = 0; o.forEach((s) => { const f = open.frets[6 - s]; if (f >= 0) { strumChord({ ...open, frets: open.frets.map((x, i) => (i === 6 - s ? x : -1)) }, 'D', k * 0.45); k++; } }); }} className="btn-secondary">♪ Arpeggio</button>
            </div>
            <div className="mt-4 text-sm">
              <div className="label mb-1">Notes</div>
              <div className="flex gap-1.5 flex-wrap">{open.frets.map((f, i) => f >= 0 ? <span key={i} className="chip bg-fill">{['E', 'A', 'D', 'G', 'B', 'e'][i]}: <b>{noteNameAt(6 - i, f)}</b></span> : <span key={i} className="chip bg-sys-red/10 text-sys-red">{['E', 'A', 'D', 'G', 'B', 'e'][i]}: ✕</span>)}</div>
              <div className="label mb-1 mt-3">Fingering</div>
              <p className="font-semibold">{open.frets.map((f, i) => f > 0 ? `Finger ${open.fingers[i]} on ${['low E', 'A', 'D', 'G', 'B', 'high e'][i]} fret ${f}` : null).filter(Boolean).join(' · ') || 'All open strings.'}{open.barre && ` · Barre fret ${open.barre.fret} across strings ${open.barre.from}–${open.barre.to}.`}</p>
              {open.tip && <><div className="label mb-1 mt-3">Tip</div><p className="font-semibold">{open.tip}</p></>}
              <div className="label mb-1 mt-3">Difficulty</div>
              <div className="flex gap-1">{Array.from({ length: 5 }).map((_, i) => <span key={i} className={`w-3 h-3 rounded-full ${i < open.difficulty ? 'bg-tint' : 'bg-line'}`} />)}</div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
