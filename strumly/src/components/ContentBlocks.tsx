import type { ContentBlock } from '../lib/types';
import { ChordDiagram } from './ChordDiagram';
import { Fretboard } from './Fretboard';
import { TabBlock } from './TabBlock';
import { StrumPattern } from './StrumPattern';
import { Staff } from './Staff';
import { FrettingArt, GuitarAnatomy, StringsArt } from './Art';
import { useStore } from '../lib/store';

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return <div className="space-y-5">{blocks.map((b, i) => <Block key={i} b={b} />)}</div>;
}

function Block({ b }: { b: ContentBlock }) {
  switch (b.type) {
    case 'text':
      return (<div>{b.title && <h3 className="h3 mb-1">{b.title}</h3>}<p className="text-body leading-relaxed">{b.text}</p></div>);
    case 'tip':
      return (<div className="rounded-[12px] bg-tint/10 p-4 text-subhead"><span className="font-semibold text-tint">Tip. </span>{b.text}</div>);
    case 'callout':
      return (<div className="rounded-[12px] bg-fill p-4 text-subhead">{b.title && <div className="font-semibold mb-0.5">{b.title}</div>}{b.text}</div>);
    case 'list':
      return (
        <div>{b.title && <h3 className="h3 mb-2">{b.title}</h3>}
          <ol className="space-y-2">{b.items?.map((it, i) => <li key={i} className="flex gap-3 text-body"><span className="w-6 h-6 rounded-full bg-fill text-footnote font-semibold flex items-center justify-center shrink-0 mt-0.5 text-muted">{i + 1}</span><span>{it}</span></li>)}</ol>
        </div>
      );
    case 'chord':
      return (<div className="card p-4 flex flex-col items-center">{b.title && <div className="h3 mb-2">{b.title}</div>}<ChordDiagram chord={b.chord!} size={160} /><div className="text-footnote text-muted mt-1">Tap to hear</div></div>);
    case 'chords':
      return (<div className="card p-4">{b.title && <div className="h3 mb-3 text-center">{b.title}</div>}<div className="flex flex-wrap justify-center gap-3">{b.chords?.map((c, i) => <ChordDiagram key={`${c}-${i}`} chord={c} size={110} />)}</div><div className="text-footnote text-muted mt-1 text-center">Tap to hear</div></div>);
    case 'tab':
      return <TabBlock tab={b.tab!} label={b.tabLabel ?? b.title} />;
    case 'fretboard':
      return (<div className="card p-3">{b.title && <div className="h3 mb-2 px-1">{b.title}</div>}<Fretboard from={b.frets?.[0] ?? 0} to={b.frets?.[1] ?? 12} highlights={b.highlight} compact={(b.frets?.[1] ?? 12) - (b.frets?.[0] ?? 0) > 7} /><div className="text-footnote text-muted mt-1 px-1">Tap a fret to hear the note</div></div>);
    case 'staff':
      return (<div className="card p-4">{b.title && <div className="h3 mb-3 pr-16">{b.title}</div>}<Staff notes={b.staff ?? []} keySig={b.keySig} timeSig={b.timeSig} showNames={b.showNames} bpm={b.bpm} />{b.text && <p className="text-footnote text-muted mt-3">{b.text}</p>}<div className="text-footnote text-muted mt-1">Tap a note to hear it</div></div>);
    case 'art':
      return <ArtBlock b={b} />;
    case 'strum':
      return (<div className="card p-4">{b.title && <div className="h3 mb-3 text-center">{b.title}</div>}<StrumPattern pattern={b.pattern!} /></div>);
  }
}

function ArtBlock({ b }: { b: ContentBlock }) {
  const flip = useStore((s) => s.profile?.handedness === 'left');
  return (
    <figure className="card p-4">
      {b.title && <div className="h3 mb-3">{b.title}</div>}
      {b.art === 'anatomy' && <GuitarAnatomy />}
      {b.art === 'strings' && <StringsArt flip={flip} />}
      {b.art === 'fretting' && <FrettingArt />}
      {b.text && <figcaption className="text-footnote text-muted mt-3">{b.text}</figcaption>}
    </figure>
  );
}
