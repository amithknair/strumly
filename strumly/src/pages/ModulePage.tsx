import { useParams, Navigate } from 'react-router-dom';
import { findModule, isLessonUnlocked, isModuleUnlocked, moduleProgress } from '../data/curriculum';
import { useStore } from '../lib/store';
import { PageHeader, Group, Row } from '../components/ui';
import { IconCheck, IconLock } from '../components/Icons';
import { ArtTile, moduleGlyph } from '../components/Art';

export function ModulePage() {
  const { id } = useParams();
  const m = findModule(id!);
  const lessons = useStore((s) => s.lessons);
  const assessments = useStore((s) => s.assessments);
  const startLevel = useStore((s) => s.startLevel);
  if (!m) return <Navigate to="/learn" replace />;
  const prog = { lessons, assessments };
  if (!isModuleUnlocked(m.id, prog, startLevel)) return <Navigate to="/learn" replace />;
  const mp = moduleProgress(m, prog);
  const allDone = mp.done === m.lessons.length;
  const a = assessments[m.assessment.id];

  return (
    <div>
      <PageHeader back={{ to: '/learn', label: 'Learn' }} title={m.title} subtitle={m.description} right={<ArtTile name={moduleGlyph(m.id, m.title)} size={48} className="mb-1" />} />
      <Group title="Lessons">
        {m.lessons.map((l, i) => {
          const done = !!lessons[l.id];
          const unlocked = isLessonUnlocked(l.id, prog, startLevel);
          return (
            <Row key={l.id} to={`/learn/lesson/${l.id}`} disabled={!unlocked} leading={<span className="text-subhead text-muted">{i + 1}</span>} title={l.title} subtitle={`${l.minutes} min`} trailing={done ? <IconCheck className="text-sys-green" /> : !unlocked ? <IconLock /> : undefined} chevron={unlocked && !done} />
          );
        })}
      </Group>
      <Group title="Assessment" footer={allDone ? `${m.assessment.questions.length} questions and ${m.assessment.practical.length} practical task${m.assessment.practical.length === 1 ? '' : 's'}. ${Math.round(m.assessment.passMark * 100)}% to pass.` : 'Complete all lessons to unlock.'}>
        <Row to={`/learn/assessment/${m.assessment.id}`} disabled={!allDone} title={m.assessment.title} subtitle={a ? `Best ${Math.round(a.bestScore * 100)}% · ${a.attempts} attempt${a.attempts === 1 ? '' : 's'}` : undefined} trailing={mp.passed ? <IconCheck className="text-sys-green" /> : !allDone ? <IconLock /> : undefined} chevron={allDone && !mp.passed} />
      </Group>
    </div>
  );
}
