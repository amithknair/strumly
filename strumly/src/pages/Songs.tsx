import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SONGS, type Song } from '../data/songs';
import { useStore, songMastery } from '../lib/store';
import { detectKey, parseSheet, sheetChords, shapeIdFor } from '../lib/chordsheet';
import { searchInternet, chordSearchUrl, type SongHit } from '../lib/songsearch';
import { PageHeader, Group, Row, Ring, Modal, Segmented } from '../components/ui';
import { ArtTile, Glyph } from '../components/Art';
import { IconPin } from '../components/Icons';

const DIFF = ['', 'Easy', 'Medium', 'Harder'];

export function Songs() {
  const nav = useNavigate();
  const custom = useStore((s) => s.songs);
  const progress = useStore((s) => s.songProgress);
  const recentIds = useStore((s) => s.recentSongs);
  const pinned = useStore((s) => s.pinnedSongs);
  const lists = useStore((s) => s.songLists);
  const [q, setQ] = useState('');
  const [adding, setAdding] = useState<Partial<Song> | null>(null);
  const [netRaw, setNet] = useState<{ q: string; state: 'idle' | 'loading' | 'done' | 'error'; hits: SongHit[]; error?: string }>({ q: '', state: 'idle', hits: [] });
  const abort = useRef<AbortController | null>(null);

  const all = useMemo(() => [...Object.values(custom).sort((a, b) => (b.addedAt ?? '').localeCompare(a.addedAt ?? '')), ...SONGS], [custom]);
  const byId = (id: string) => all.find((s) => s.id === id);
  const needle = q.trim().toLowerCase();
  const net = netRaw.q === needle ? netRaw : { q: needle, state: 'idle' as const, hits: [] as SongHit[] };
  const results = needle ? all.filter((s) => (s.title + ' ' + s.artist + ' ' + s.tags.join(' ') + ' ' + s.key).toLowerCase().includes(needle)) : all;
  const recent = recentIds.map(byId).filter(Boolean) as Song[];
  const pinnedSongs = pinned.map(byId).filter(Boolean) as Song[];
  const listNames = Object.keys(lists).filter((k) => lists[k].length).sort();


  const searchOnline = async () => {
    abort.current?.abort();
    const ac = new AbortController();
    abort.current = ac;
    const key = needle;
    setNet({ q: key, state: 'loading', hits: [] });
    try {
      const hits = await searchInternet(q, ac.signal);
      if (!ac.signal.aborted) setNet({ q: key, state: 'done', hits });
    } catch {
      if (!ac.signal.aborted) setNet({ q: key, state: 'error', hits: [], error: navigator.onLine ? 'The search service did not answer. Try again in a moment.' : 'You are offline. Connect to the internet to search.' });
    }
  };

  const SongRow = ({ s }: { s: Song }) => {
    const m = songMastery(progress[s.id]);
    return (
      <Row to={`/songs/${s.id}`} leading={<Ring value={m} size={38} stroke={3} color={m >= 1 ? 'rgb(var(--green))' : 'rgb(var(--tint))'}><ArtTile name={s.custom ? 'pen' : 'notes'} size={28} glyph={15} /></Ring>} title={<span className="inline-flex items-center gap-1.5">{s.title}{pinned.includes(s.id) && <IconPin size={12} className="text-tint shrink-0" />}</span>} subtitle={`${s.artist} · ${s.key} · ${DIFF[s.difficulty]}${m > 0 ? ` · ${Math.round(m * 100)}%` : ''}`} chevron />
    );
  };

  return (
    <div>
      <PageHeader title="Songs" subtitle="Type a song. Get the chords, the lyrics and a play-along." right={<button onClick={() => setAdding({})} className="btn-sm bg-ink text-bg font-semibold mb-1 whitespace-nowrap">Add song</button>} />
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a song, artist or style…" className="input" aria-label="Search songs" enterKeyHint="search" onKeyDown={(e) => { if (e.key === 'Enter' && needle) searchOnline(); }} />

      {needle && (
        <div className="card p-4 mt-4">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="h3">{results.length ? `${results.length} on this device` : `“${q.trim()}” isn’t on this device`}</div>
              <p className="text-footnote text-muted mt-0.5">Search the internet for the song, then add it to your library.</p>
            </div>
            <button onClick={searchOnline} disabled={net.state === 'loading'} className="btn-sm bg-tint text-white whitespace-nowrap shrink-0">{net.state === 'loading' ? 'Searching…' : 'Search internet'}</button>
          </div>
          {net.state === 'error' && <p className="text-footnote text-sys-red mt-3">{net.error}</p>}
          {net.state === 'done' && net.hits.length === 0 && <p className="text-footnote text-muted mt-3">Nothing found online. Check the spelling, or add the song by hand.</p>}
          {net.state === 'done' && net.hits.length > 0 && (
            <div className="mt-3 -mx-4 border-t border-line">
              {net.hits.map((h) => (
                <Row key={h.id} onClick={() => setAdding({ title: h.title, artist: h.artist, year: h.year ?? undefined, source: 'internet' })} leading={<Glyph name="sparkle" size={18} className="text-tint" />} title={h.title} subtitle={`${h.artist}${h.year ? ` · ${h.year}` : ''}${h.publicDomain ? ' · likely public domain' : ''}`} trailing={<span className="chip bg-tint/10 text-tint">Add</span>} />
              ))}
              <p className="text-caption text-muted px-4 pt-3">Song details come from the MusicBrainz open database. Chords and lyrics are not downloaded: paste the chord sheet on the next step.</p>
            </div>
          )}
        </div>
      )}

      {!needle && pinnedSongs.length > 0 && <Group title="Pinned" footer="Songs you are working on now. Pin or unpin from a song's page.">{pinnedSongs.map((s) => <SongRow key={s.id} s={s} />)}</Group>}
      {!needle && listNames.map((name) => (
        <Group key={name} title={name}>{(lists[name].map(byId).filter(Boolean) as Song[]).map((s) => <SongRow key={s.id} s={s} />)}</Group>
      ))}
      {!needle && pinnedSongs.length === 0 && recent.length > 0 && <Group title="Continue">{recent.slice(0, 3).map((s) => <SongRow key={s.id} s={s} />)}</Group>}
      {results.length > 0 && (
        <Group title={needle ? 'On this device' : 'Library'} footer={!needle ? 'Traditional and public-domain songs, chosen to match the chords you learn in the first levels. Your own songs appear first.' : undefined}>
          {results.map((s) => <SongRow key={s.id} s={s} />)}
        </Group>
      )}
      {!needle && Object.keys(custom).length === 0 && (
        <Group title="Your songs"><div className="p-4 text-subhead text-muted">Search the internet for a song or paste its chord sheet. It stays on this device.</div></Group>
      )}

      <AddSongSheet key={adding ? JSON.stringify(adding) : 'closed'} open={adding !== null} initial={adding ?? {}} onClose={() => setAdding(null)} onSaved={(id) => { setAdding(null); nav(`/songs/${id}`); }} />
    </div>
  );
}

const PLACEHOLDER = `Paste chords over lyrics, like:

G            D
Should auld acquaintance be forgot

or inline, like:

Should [G]auld acquaintance [D]be forgot`;

export function AddSongSheet({ open, onClose, onSaved, initial = {} }: { open: boolean; onClose: () => void; onSaved: (id: string) => void; initial?: Partial<Song> }) {
  const addSong = useStore((s) => s.addSong);
  const [title, setTitle] = useState(initial.title ?? '');
  const [artist, setArtist] = useState(initial.artist ?? '');
  const [text, setText] = useState('');
  const [key, setKey] = useState('');
  const [bpm, setBpm] = useState(initial.bpm ?? 90);
  const [timeSig, setTimeSig] = useState<Song['timeSig']>(initial.timeSig ?? '4/4');
  const parsed = useMemo(() => parseSheet(text), [text]);
  const chords = sheetChords(parsed.lines);
  const unknown = chords.filter((c) => !shapeIdFor(c));
  const guessedKey = detectKey(chords);
  const effTitle = title || parsed.meta.title || '';
  const canSave = effTitle.trim().length > 0 && chords.length > 0;

  const save = () => {
    const id = 'my-' + effTitle.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString(36);
    addSong({ id, title: effTitle.trim(), artist: artist.trim() || parsed.meta.artist || 'Unknown', year: initial.year, key: key || guessedKey || chords[0], bpm: Number(parsed.meta.tempo) || bpm, timeSig, strum: timeSig === '4/4' ? 'D - D U - U D U' : 'D - D U D U', difficulty: unknown.length || chords.some((c) => /^(F|B|Bm|Bb|F#m)$/.test(c)) ? 2 : 1, tags: ['my song'], tips: [], sheet: text, custom: true, source: initial.source ?? 'manual' });
    onSaved(id);
  };

  return (
    <Modal open={open} onClose={onClose} title={initial.title ? `Add “${initial.title}”` : 'Add a song'}>
      <div className="space-y-3">
        <input value={effTitle} onChange={(e) => setTitle(e.target.value)} placeholder="Song title" className="input" />
        <input value={artist} onChange={(e) => setArtist(e.target.value)} placeholder="Artist (optional)" className="input" />
        {effTitle.trim() && (
          <a href={chordSearchUrl(effTitle.trim(), artist.trim())} target="_blank" rel="noreferrer" className="btn-secondary w-full !h-[42px] text-subhead">Find its chord sheet online, then paste it below</a>
        )}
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
        <button disabled={!canSave} onClick={save} className="btn-primary w-full">Save to library</button>
      </div>
    </Modal>
  );
}
