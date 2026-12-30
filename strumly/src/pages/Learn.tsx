import { LEVELS, levelProgress, moduleProgress, isModuleUnlocked } from '../data/curriculum';
import { useStore } from '../lib/store';
import { PageHeader, Group, Row } from '../components/ui';
import { IconCheck, IconLock } from '../components/Icons';

export function Learn() {
  const lessons = useStore((s) => s.lessons);
  const assessments = useStore((s) => s.assessments);
  const startLevel = useStore((s) => s.startLevel);
  const prog = { lessons, assessments };

  return (
    <div>
      <PageHeader title="Learn" />
      {LEVELS.map((lvl) => {
        const lp = levelProgress(lvl, prog);
        return (
          <Group key={lvl.id} title={`Level ${lvl.number} · ${lvl.title}`} footer={lp.complete ? 'Complete' : lvl.subtitle}>
            {lvl.modules.map((m) => {
              const mp = moduleProgress(m, prog);
              const unlocked = isModuleUnlocked(m.id, prog, startLevel);
              return (
                <Row
                  key={m.id}
                  to={`/learn/module/${m.id}`}
                  disabled={!unlocked}
                  title={m.title}
                  subtitle={mp.complete ? 'Complete' : `${mp.done} of ${m.lessons.length} lessons`}
                  trailing={mp.complete ? <IconCheck className="text-sys-green" /> : !unlocked ? <IconLock /> : undefined}
                  chevron={unlocked && !mp.complete}
                />
              );
            })}
          </Group>
        );
      })}
    </div>
  );
}
