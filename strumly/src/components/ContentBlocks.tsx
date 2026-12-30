import type { ContentBlock } from '../lib/types';
import { ChordDiagram } from './ChordDiagram';
import { Fretboard } from './Fretboard';
import { TabBlock } from './TabBlock';
import { StrumPattern } from './StrumPattern';

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((b, i) => (
        <Block key={i} b={b} />
      ))}
    </div>
  );
}

function Block({ b }: { b: ContentBlock }) {
  switch (b.type) {
    case 'text':
      return (
        <div>
          {b.title && <h3 className="h3 mb-1.5">{b.title}</h3>}
          <p className="leading-relaxed font-medium text-ink/90">{b.text}</p>
        </div>
      );
    case 'tip':
      return (
        <div className="rounded-2xl bg-brand-yellow/20 border border-brand-yellow/50 p-4 flex gap-3">
          <span className="text-2xl">💡</span>
          <p className="font-semibold text-ink/90">{b.text}</p>
        </div>
      );
    case 'callout':
      return (
        <div className="rounded-2xl bg-brand-purple/10 border border-brand-purple/30 p-4">
          {b.title && <div className="font-extrabold text-brand-purple dark:text-brand-yellow mb-1">{b.title}</div>}
          <p className="font-semibold text-ink/90">{b.text}</p>
        </div>
      );
    case 'list':
      return (
        <div>
          {b.title && <h3 className="h3 mb-2">{b.title}</h3>}
          <ol className="space-y-2">
            {b.items?.map((it, i) => (
              <li key={i} className="flex gap-3 font-medium">
                <span className="w-6 h-6 rounded-full bg-brand-orange text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                <span>{it}</span>
              </li>
            ))}
          </ol>
        </div>
      );
    case 'chord':
      return (
        <div className="card p-4 flex flex-col items-center text-ink">
          {b.title && <div className="font-extrabold mb-2">{b.title}</div>}
          <ChordDiagram chord={b.chord!} size={170} />
          <div className="text-xs text-muted font-semibold mt-1">Tap the diagram to hear it</div>
        </div>
      );
    case 'chords':
      return (
        <div className="card p-4 text-ink">
          {b.title && <div className="font-extrabold mb-3 text-center">{b.title}</div>}
          <div className="flex flex-wrap justify-center gap-3">
            {b.chords?.map((c, i) => <ChordDiagram key={`${c}-${i}`} chord={c} size={120} />)}
          </div>
          <div className="text-xs text-muted font-semibold mt-1 text-center">Tap any diagram to hear it</div>
        </div>
      );
    case 'tab':
      return <TabBlock tab={b.tab!} label={b.tabLabel ?? b.title} />;
    case 'fretboard':
      return (
        <div className="card p-4">
          {b.title && <div className="font-extrabold mb-3">{b.title}</div>}
          <Fretboard from={b.frets?.[0] ?? 0} to={b.frets?.[1] ?? 12} highlights={b.highlight} compact={(b.frets?.[1] ?? 12) - (b.frets?.[0] ?? 0) > 7} />
          <div className="text-xs text-muted font-semibold mt-2">Tap any fret to hear the note</div>
        </div>
      );
    case 'strum':
      return (
        <div className="card p-4">
          {b.title && <div className="font-extrabold mb-3 text-center">{b.title}</div>}
          <StrumPattern pattern={b.pattern!} />
        </div>
      );
  }
}
