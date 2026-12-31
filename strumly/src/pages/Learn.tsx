import { LEVELS, levelProgress, moduleProgress, isModuleUnlocked } from '../data/curriculum';
import { useStore } from '../lib/store';
import { PageHeader, Group, Row, Ring } from '../components/ui';
import { IconCheck, IconLock } from '../components/Icons';
import { ArtTile, Glyph, levelGlyph, moduleGlyph } from '../components/Art';

export function Learn({ embedded = false }: { embedded?: boolean }) {
  const lessons = useStore((s) => s.lessons);
  const assessments = useStore((s) => s.assessments);
  const startLevel = useStore((s) => s.startLevel);
  const prog = { lessons, assessments };

  return (
    <div>
      {!embedded && <PageHeader title="Learn" subtitle="Five levels, from your first note to the stage." />}
      {LEVELS.map((lvl) => {
        const lp = levelProgress(lvl, prog);
        const open = lvl.modules.some((m) => isModuleUnlocked(m.id, prog, startLevel));
        return (
          <section key={lvl.id} className="mt-6 first:mt-0">
            <div className={`flex items-center gap-3 px-1 mb-2 ${open ? '' : 'opacity-60'}`}>
              <Ring value={lp.pct} size={44} stroke={3.5} color={lp.complete ? 'rgb(var(--green))' : 'rgb(var(--tint))'}>
                <Glyph name={levelGlyph(lvl.number)} size={18} className={lp.complete ? 'text-sys-green' : 'text-ink'} />
              </Ring>
              <div className="min-w-0 flex-1">
                <div className="label">Level {lvl.number}</div>
                <div className="text-headline font-semibold leading-tight">{lvl.title}</div>
                <div className="text-footnote text-muted truncate">{lp.complete ? 'Complete' : lvl.subtitle}</div>
              </div>
            </div>
            <Group>
              {lvl.modules.map((m) => {
                const mp = moduleProgress(m, prog);
                const unlocked = isModuleUnlocked(m.id, prog, startLevel);
                return (
                  <Row
                    key={m.id}
                    to={`/learn/module/${m.id}`}
                    disabled={!unlocked}
                    leading={<ArtTile name={moduleGlyph(m.id, m.title)} tone={mp.complete ? 'ink' : unlocked ? 'tint' : 'muted'} />}
                    title={m.title}
                    subtitle={mp.complete ? 'Complete' : `${mp.done} of ${m.lessons.length} lessons`}
                    trailing={mp.complete ? <IconCheck className="text-sys-green" /> : !unlocked ? <IconLock /> : undefined}
                    chevron={unlocked && !mp.complete}
                  />
                );
              })}
            </Group>
          </section>
        );
      })}
    </div>
  );
}
