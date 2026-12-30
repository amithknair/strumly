import { Link, useParams } from 'react-router-dom';
import { PageHeader } from '../components/ui';
import { Tuner } from './tools/Tuner';
import { MetronomeTool } from './tools/MetronomeTool';
import { ChordLibrary } from './tools/ChordLibrary';
import { FretboardExplorer } from './tools/FretboardExplorer';

const TOOLS = [
  { id: 'tuner', title: 'Tuner', icon: '🎚️', desc: 'Chromatic tuner using your microphone, plus reference tones.' },
  { id: 'metronome', title: 'Metronome', icon: '⏱️', desc: 'Tempo, time signatures, subdivisions, tap tempo and a speed trainer.' },
  { id: 'chords', title: 'Chord Library', icon: '📖', desc: 'Every chord in the course with playable diagrams and fingering tips.' },
  { id: 'fretboard', title: 'Fretboard Explorer', icon: '🗺️', desc: 'See notes and scales across the whole neck. Tap to hear them.' },
];

export function Tools() {
  const { tool } = useParams();
  const active = TOOLS.find((t) => t.id === tool);
  return (
    <div>
      <PageHeader title={active ? active.title : 'Guitar Tools'} subtitle={active ? active.desc : 'Utilities every guitarist needs, built in.'} />
      <div className="flex gap-2 overflow-x-auto pb-2 mb-5 -mx-1 px-1">
        {TOOLS.map((t) => (
          <Link key={t.id} to={`/tools/${t.id}`} className={`shrink-0 rounded-xl px-4 py-2.5 font-bold flex items-center gap-2 transition ${tool === t.id ? 'bg-brand-orange text-white shadow-glow' : 'bg-surface border border-line hover:border-brand-orange/50'}`}>{t.icon} {t.title}</Link>
        ))}
      </div>
      {!active && (
        <div className="grid sm:grid-cols-2 gap-4">
          {TOOLS.map((t) => (
            <Link key={t.id} to={`/tools/${t.id}`} className="card p-6 hover:-translate-y-0.5 hover:border-brand-orange/50 transition">
              <div className="text-4xl">{t.icon}</div>
              <div className="h3 mt-2">{t.title}</div>
              <p className="text-sm text-muted font-semibold">{t.desc}</p>
            </Link>
          ))}
        </div>
      )}
      {tool === 'tuner' && <Tuner />}
      {tool === 'metronome' && <MetronomeTool />}
      {tool === 'chords' && <ChordLibrary />}
      {tool === 'fretboard' && <FretboardExplorer />}
    </div>
  );
}
