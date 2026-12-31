/**
 * Internet song lookup via the MusicBrainz open database (title, artist, year).
 * It returns metadata only: chord sheets and lyrics are not downloaded, the learner pastes those.
 */
export interface SongHit { id: string; title: string; artist: string; year: string | null; publicDomain: boolean }

interface MBRecording { id: string; title: string; 'first-release-date'?: string; 'artist-credit'?: { name: string; artist?: { name: string } }[]; score?: number }

export async function searchInternet(query: string, signal?: AbortSignal): Promise<SongHit[]> {
  const q = query.trim();
  if (!q) return [];
  const url = `https://musicbrainz.org/ws/2/recording/?query=${encodeURIComponent(`recording:"${q}" OR recording:${q}*`)}&fmt=json&limit=25`;
  const res = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`Search failed (${res.status})`);
  const data = (await res.json()) as { recordings?: MBRecording[] };
  const seen = new Set<string>();
  const hits: SongHit[] = [];
  for (const r of data.recordings ?? []) {
    const artist = (r['artist-credit'] ?? []).map((c) => c.name || c.artist?.name || '').filter(Boolean).join(', ') || 'Unknown artist';
    const key = (r.title + '|' + artist).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const year = r['first-release-date']?.slice(0, 4) ?? null;
    hits.push({ id: r.id, title: r.title, artist, year, publicDomain: !!year && Number(year) < 1929 });
    if (hits.length >= 10) break;
  }
  return hits;
}

export const chordSearchUrl = (title: string, artist?: string) => `https://www.google.com/search?q=${encodeURIComponent(`${title} ${artist && artist !== 'Unknown artist' ? artist + ' ' : ''}guitar chords`)}`;
