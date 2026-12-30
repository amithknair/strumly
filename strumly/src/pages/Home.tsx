import { Link } from 'react-router-dom';
import { useStore, todayMinutes } from '../lib/store';
import { nextUp } from '../data/curriculum';
import { Ring, Group, Row } from '../components/ui';
import { IconFlame } from '../components/Icons';

export function Home() {
  const s = useStore();
  const next = nextUp({ lessons: s.lessons, assessments: s.assessments }, s.startLevel);
  const mins = todayMinutes(s.sessions);
  const goal = s.profile?.dailyMinutes ?? 10;
  const done = mins >= goal;
  const day = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div>
      <div className="pt-3 pb-4">
        <div className="text-footnote uppercase tracking-wide text-muted">{day}</div>
        <h1 className="h1">Today</h1>
      </div>

      {/* Goal */}
      <div className="card p-4 flex items-center gap-4">
        <Ring value={Math.min(1, mins / goal)} size={64} stroke={7} color={done ? 'rgb(var(--green))' : 'rgb(var(--tint))'}>
          <span className="text-subhead font-semibold">{mins}</span>
        </Ring>
        <div className="flex-1">
          <div className="text-headline font-semibold">{done ? 'Goal reached' : `${goal - mins} min to go`}</div>
          <div className="text-footnote text-muted">{goal}-minute daily goal</div>
        </div>
        {s.streak > 0 && <div className="flex items-center gap-1 text-subhead font-semibold text-tint"><IconFlame /> {s.streak}</div>}
      </div>

      {/* Next lesson */}
      {next ? (
        <Group title="Up next">
          <div className="p-4">
            <div className="text-footnote text-muted">{next.module.title}</div>
            <div className="text-title3 font-semibold mt-0.5">{next.kind === 'lesson' ? next.lesson.title : next.assessment.title}</div>
            <p className="text-subhead text-muted mt-1">{next.kind === 'lesson' ? next.lesson.summary : `Pass this to complete the module. ${Math.round(next.assessment.passMark * 100)}% to pass.`}</p>
            <Link to={next.kind === 'lesson' ? `/learn/lesson/${next.lesson.id}` : `/learn/assessment/${next.assessment.id}`} className="btn-primary w-full mt-4">
              {next.kind === 'lesson' ? `Start lesson · ${next.lesson.minutes} min` : 'Start assessment'}
            </Link>
          </div>
        </Group>
      ) : (
        <Group title="Up next"><div className="p-4 text-subhead text-muted">You have finished the whole curriculum. Keep sharp with daily practice.</div></Group>
      )}

      <Group title="Practice">
        <Row to="/practice/session" title="Today's routine" subtitle={`${goal} minutes · drills for your level`} chevron />
      </Group>
    </div>
  );
}
