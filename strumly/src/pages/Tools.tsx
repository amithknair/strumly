import { useParams } from 'react-router-dom';
import { PageHeader, Group, Row } from '../components/ui';
import { Tuner } from './tools/Tuner';
import { MetronomeTool } from './tools/MetronomeTool';
import { ChordLibrary } from './tools/ChordLibrary';
import { FretboardExplorer } from './tools/FretboardExplorer';
import { ArtTile, toolGlyph } from '../components/Art';

const TOOLS = [
  { id: 'tuner', title: 'Tuner', desc: 'Tune with the microphone or reference tones.' },
  { id: 'metronome', title: 'Metronome', desc: 'Tempo, time signature, subdivisions, speed trainer.' },
  { id: 'chords', title: 'Chord Library', desc: 'Every chord in the course, playable.' },
  { id: 'fretboard', title: 'Fretboard', desc: 'Notes and scales across the neck.' },
];

export function Tools() {
  const { tool } = useParams();
  const active = TOOLS.find((t) => t.id === tool);
  if (!active)
    return (
      <div>
        <PageHeader title="Tools" />
        <Group>{TOOLS.map((t) => <Row key={t.id} to={`/tools/${t.id}`} leading={<ArtTile name={toolGlyph(t.id)} size={40} />} title={t.title} subtitle={t.desc} chevron />)}</Group>
      </div>
    );
  return (
    <div>
      <PageHeader back={{ to: '/tools', label: 'Tools' }} title={active.title} right={<ArtTile name={toolGlyph(active.id)} size={44} className="mb-1" />} />
      {tool === 'tuner' && <Tuner />}
      {tool === 'metronome' && <MetronomeTool />}
      {tool === 'chords' && <ChordLibrary />}
      {tool === 'fretboard' && <FretboardExplorer />}
    </div>
  );
}
