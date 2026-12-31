import { Link } from 'react-router-dom';
import { useStore, todayMinutes, minutesByDay, songMastery } from '../lib/store';
import { ALL_LESSONS, isLessonUnlocked, nextUp } from '../data/curriculum';
import { Ring, Group, Row } from '../components/ui';
import { IconFlame, IconLock } from '../components/Icons';
import { ArtTile, GuitarArt, moduleGlyph } from '../components/Art';
import { SONGS } from '../data/songs';
import { todayISO } from '../lib/gamification';

function greeting(h: number) {
  if (h < 5) return 'Still up';
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  if (h < 22) return 'Good evening';
  return 'Night owl';
}

function welcomeLine(opts: { streak: number; done: boolean; left: number; lessonsDone: number; name?: string }) {
  const { streak, done, left, lessonsDone } = opts;
  if (done && streak >= 7) return `Goal done and a ${streak}-day streak. You are building a real habit.`;
  if (done) return 'Today\'s goal is done. Anything more is a bonus.';
  if (lessonsDone === 0) return 'Every guitarist started with one chord. Yours is a few minutes away.';
  if (streak >= 30) return `${streak} days in a row. ${left} more minutes keeps the fire going.`;
  if (streak >= 3) return `Day ${streak} of your streak. ${left} minutes today keeps it alive.`;
  if (streak === 0) return 'A fresh start. Ten focused minutes beats an hour of scrolling.';
  return `Pick up where you left off. ${left} minutes to today's goal.`;
}

export function Home() {
  const s = useStore();
  const prog = { lessons: s.lessons, assessments: s.assessments };
  const next = nextUp(prog, s.startLevel);
  const mins = todayMinutes(s.sessions);
  const goal = s.profile?.dailyMinutes ?? 10;
  const done = mins >= goal;
  const first = s.profile?.name?.split(' ')[0];
  const hour = new Date().getHours();
  const week = minutesByDay(s.sessions, 7);
  const today = todayISO();
  const upcoming = ALL_LESSONS.filter((l) => !s.lessons[l.id] && l.level.number >= s.startLevel).slice(0, 3);
  const recent = s.recentSongs.map((id) => s.songs[id] ?? SONGS.find((x) => x.id === id)).filter(Boolean).slice(0, 2);
  const line = welcomeLine({ streak: s.streak, done, left: Math.max(0, goal - mins), lessonsDone: Object.keys(s.lessons).length, name: first });

  return (
    <div>
      {/* welcome */}
      <section className="relative overflow-hidden rounded-[22px] mt-3 p-5 text-white bg-gradient-to-br from-[#2F7BFF] via-[#0A5BFF] to-[#0033B8] shadow-[0_18px_40px_-20px_rgba(10,91,255,0.7)]">
        <GuitarArt className="absolute -right-20 -bottom-10 w-[320px] text-white opacity-20 pointer-events-none [&_*]:!stroke-white [&_*]:!fill-transparent" />
        <div className="relative">
          <div className="text-caption font-semibold uppercase tracking-[0.1em] text-white/70">{new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</div>
          <h1 className="text-title1 font-bold tracking-[-0.02em] mt-1">{greeting(hour)}{first ? `, ${first}` : ''}</h1>
          <p className="text-subhead text-white/85 mt-1.5 max-w-[26ch]">{line}</p>
          <div className="flex items-center gap-4 mt-5">
            <Ring value={Math.min(1, mins / goal)} size={56} stroke={5} color="#fff">
              <span className="text-subhead font-semibold tabular-nums">{mins}</span>
            </Ring>
            <div className="flex-1">
              <div className="text-headline font-semibold">{done ? 'Goal reached' : `${goal - mins} min to go`}</div>
              <div className="text-footnote text-white/70">{goal}-minute daily goal</div>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-subhead font-semibold"><IconFlame size={15} /> {s.streak}</div>
          </div>
        </div>
      </section>

      {/* streak calendar */}
      <Group title="This week" footer={s.bestStreak > 1 ? `Best streak ${s.bestStreak} days · ${week.filter((d) => d.minutes > 0).length} of 7 days practised` : 'Practise on consecutive days to grow your streak.'}>
        <div className="p-4 grid grid-cols-7 gap-1">
          {week.map((d) => {
            const date = new Date(d.date + 'T12:00:00');
            const isToday = d.date === today;
            const hit = d.minutes >= goal;
            const some = d.minutes > 0;
            return (
              <div key={d.date} className="flex flex-col items-center gap-1.5">
                <span className={`text-caption2 font-semibold uppercase ${isToday ? 'text-tint' : 'text-muted'}`}>{date.toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 2)}</span>
                <span className={`w-9 h-9 rounded-full flex items-center justify-center text-footnote font-semibold tabular-nums transition ${hit ? 'bg-tint text-white' : some ? 'bg-tint/20 text-tint' : 'bg-fill text-muted'} ${isToday ? 'ring-2 ring-tint ring-offset-2 ring-offset-surface' : ''}`}>
                  {hit ? <IconFlame size={16} /> : date.getDate()}
                </span>
              </div>
            );
          })}
        </div>
      </Group>

      {/* next lessons */}
      <Group title="Next lessons" footer={next?.kind === 'assessment' ? `${next.module.title}: all lessons done. Pass the assessment to finish the module.` : undefined}>
        {next?.kind === 'assessment' && (
          <Row to={`/learn/assessment/${next.assessment.id}`} leading={<ArtTile name="trophy" tone="ink" />} title={next.assessment.title} subtitle={`${Math.round(next.assessment.passMark * 100)}% to pass`} chevron />
        )}
        {upcoming.map((l, i) => {
          const unlocked = isLessonUnlocked(l.id, prog, s.startLevel);
          return (
            <Row key={l.id} to={`/learn/lesson/${l.id}`} disabled={!unlocked} leading={<ArtTile name={moduleGlyph(l.module.id, l.module.title)} tone={i === 0 && unlocked ? 'tint' : 'muted'} />} title={l.title} subtitle={`${l.module.title} · ${l.minutes} min`} trailing={!unlocked ? <IconLock /> : i === 0 ? <span className="chip bg-tint text-white">Start</span> : undefined} chevron={unlocked && i !== 0} />
          );
        })}
        {!upcoming.length && !next && <div className="p-4 text-subhead text-muted">You have finished the whole curriculum. Keep sharp with songs and practice.</div>}
      </Group>

      {/* songs */}
      <Group title="Songs">
        {recent.map((song) => song && (
          <Row key={song.id} to={`/songs/${song.id}`} leading={<Ring value={songMastery(s.songProgress[song.id])} size={36} stroke={3}><ArtTile name="notes" size={26} glyph={14} /></Ring>} title={song.title} subtitle={`${song.artist} · ${Math.round(songMastery(s.songProgress[song.id]) * 100)}% mastered`} chevron />
        ))}
        <Row to="/songs" leading={<ArtTile name="guitar" tone="ink" />} title={recent.length ? 'Find another song' : 'Learn a song'} subtitle="Type a song, get the chords and play along" chevron />
      </Group>

      <Group title="Practice">
        <Row to="/practice/session" leading={<ArtTile name="metronome" />} title="Today's routine" subtitle={`${goal} minutes · drills for your level`} chevron />
        <Row to="/tools/tuner" leading={<ArtTile name="tuner" />} title="Tune up" subtitle="Microphone tuner and reference tones" chevron />
      </Group>
      <p className="text-caption text-muted text-center mt-8"><Link to="/profile" className="text-tint">Change your daily goal</Link> whenever life gets busy.</p>
    </div>
  );
}
