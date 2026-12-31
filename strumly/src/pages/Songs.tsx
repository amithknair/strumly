import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SONGS, type Song } from '../data/songs';
import { useStore, songMastery } from '../lib/store';
import { detectKey, parseSheet, sheetChords, shapeIdFor } from '../lib/chordsheet';
import { PageHeader, Group, Row, Ring, Modal, Segmented } from '../components/ui';
import { ArtTile } from '../components/Art';

const DIFF = ['', 'Easy', 'Medium', 'Harder'];

export function Songs() {
  const nav = useNavigate();
  const custom = useStore((s) => s.songs);
  const progress = useStore((s) => s.songProgress);
  const recentIds = useStore((s) => s.recentSongs);
  const [q, setQ] = useState('');
  const [adding, setAdding] = useState<string | null>(null);

  const all = useMemo(() => [...Object.values(custom).sort((a, b) => (b.addedAt ?? '').localeCompare(a.addedAt ?? '')), ...SONGS], [custom]);
  const needle = q.trim().toLowerCase();
  const results = needle ? all.filter((s) => (s.title + ' ' + s.artist + ' ' + s.tags.join(' ') + ' ' + s.key).toLowerCase().includes(needle)) : all;
  const recent = recentIds.map((id) => all.find((s) => s.id === id)).filter(Boolean) as Song[];

  const SongRow = ({ s }: { s: Song }) => {
    const m = songMastery(progress[s.id]);
    return (
      <Row to={`/songs/${s.id}`} leading={<Ring value={m} size={38} stroke={3} color={m >= 1 ? 'rgb(var(--green))' : 'rgb(var(--tint))'}><ArtTile name={s.custom ? 'pen' : 'notes'} size={28} glyph={15} /></Ring>} title={s.title} subtitle={`${s.artist} · ${s.key} · ${DIFF[s.difficulty]}${m > 0 ? ` · ${Math.round(m * 100)}%` : ''}`} chevron />
    );
  };

  return (
    <div>
      <PageHeader title="Songs" subtitle="Type a song. Get the chords, the lyrics and a play-along." right={<button onClick={() => setAdding('')} className="btn-sm bg-ink text-bg font-semibold mb-1">Add song</button>} />
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a song, artist or style…" className="input" aria-label="Search songs" />

      {needle && results.length === 0 && (
        <div className="card p-5 mt-4">
          <div className="h3">“{q.trim()}” isn’t in the library yet</div>
          <p className="text-subhead text-muted mt-1">Strumly ships only songs it is allowed to print in full. For anything else, paste the chord sheet and it becomes a full lesson: chord diagrams, drills built from its changes, transposing and a play-along.</p>
          <div className="flex flex-col gap-2 mt-4">
            <button onClick={() => setAdding(q.trim())} className="btn-primary w-full">Paste a chord sheet for “{q.trim()}”</button>
            <a href={`https://www.google.com/search?q=${encodeURIComponent(q.trim() + ' guitar chords')}`} target="_blank" rel="noreferrer" className="btn-secondary w-full">Search the web for its chords</a>
          </div>
        </div>
      )}

      {!needle && recent.length > 0 && <Group title="Continue">{recent.slice(0, 3).map((s) => <SongRow key={s.id} s={s} />)}</Group>}
      {results.length > 0 && (
        <Group title={needle ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'Library'} footer={!needle ? 'Traditional and public-domain songs, chosen to match the chords you learn in the first levels.' : undefined}>
          {results.map((s) => <SongRow key={s.id} s={s} />)}
        </Group>
      )}
      {!needle && Object.keys(custom).length === 0 && (
        <Group title="Your songs"><div className="p-4 text-subhead text-muted">Add any song you are learning by pasting its chord sheet. It stays on this device.</div></Group>
      )}

      <AddSongSheet open={adding !== null} initialTitle={adding ?? ''} onClose={() => setAdding(null)} onSaved={(id) => { setAdding(null); nav(`/songs/${id}`); }} />
    </div>
  );
}

const PLACEHOLDER = `Paste chords over lyrics, like:

G            D
Should auld acquaintance be forgot

or inline, like:

Should [G]auld acquaintance [D]be forgot`;

export function AddSongSheet({ open, onClose, onSaved, initialTitle = '' }: { open: boolean; onClose: () => void; onSaved: (id: string) => void; initialTitle?: string }) {
  const addSong = useStore((s) => s.addSong);
  const [title, setTitle] = useState(initialTitle);
  const [artist, setArtist] = useState('');
  const [text, setText] = useState('');
  const [key, setKey] = useState('');
  const [bpm, setBpm] = useState(90);
  const [timeSig, setTimeSig] = useState<Song['timeSig']>('4/4');
  const [touchedTitle, setTouchedTitle] = useState(false);
  const parsed = useMemo(() => parseSheet(text), [text]);
  const chords = sheetChords(parsed.lines);
  const unknown = chords.filter((c) => !shapeIdFor(c));
  const guessedKey = detectKey(chords);
  const effTitle = (touchedTitle ? title : title || initialTitle) || parsed.meta.title || '';
  const canSave = effTitle.trim().length > 0 && chords.length > 0;

  const save = () => {
    const id = 'my-' + effTitle.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString(36);
    addSong({ id, title: effTitle.trim(), artist: artist.trim() || parsed.meta.artist || 'Unknown', key: key || guessedKey || chords[0], bpm: Number(parsed.meta.tempo) || bpm, timeSig, strum: timeSig === '4/4' ? 'D - D U - U D U' : 'D - D U D U', difficulty: unknown.length || chords.some((c) => /^(F|B|Bm|Bb|F#m)$/.test(c)) ? 2 : 1, tags: ['my song'], tips: [], sheet: text, custom: true });
    onSaved(id);
  };

  return (
    <Modal open={open} onClose={onClose} title="Add a song">
      <div className="space-y-3">
        <input value={effTitle} onChange={(e) => { setTitle(e.target.value); setTouchedTitle(true); }} placeholder="Song title" className="input" />
        <input value={artist} onChange={(e) => setArtist(e.target.value)} placeholder="Artist (optional)" className="input" />
        <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder={PLACEHOLDER} rows={9} className="input !h-auto py-3 font-mono text-footnote leading-snug resize-y" />
        <div className="grid grid-cols-2 gap-3">
          <label className="block"><span className="label">Key</span><input value={key || guessedKey || ''} onChange={(e) => setKey(e.target.value)} placeholder="Auto" className="input mt-1" /></label>
          <label className="block"><span className="label">Tempo</span><input type="number" min={40} max={220} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} className="input mt-1" /></label>
        </div>
        <div><span className="label">Time</span><div className="mt-1"><Segmented value={timeSig} onChange={setTimeSig} options={[{ value: '4/4', label: '4/4' }, { value: '3/4', label: '3/4' }, { value: '6/8', label: '6/8' }]} /></div></div>
        {chords.length > 0 && (
          <p className="text-footnote text-muted">{chords.length} chord{chords.length === 1 ? '' : 's'}: {chords.join(', ')}.{unknown.length > 0 && ` No diagram yet for ${unknown.join(', ')}; the sheet still shows them.`}</p>
        )}
        <p className="text-caption text-muted">Your songs are saved on this device only. Use chord sheets you are allowed to copy.</p>
        <button disabled={!canSave} onClick={save} className="btn-primary w-full">Save song</button>
      </div>
    </Modal>
  );
}
