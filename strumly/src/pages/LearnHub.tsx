import { useNavigate } from 'react-router-dom';
import { PageHeader, Segmented } from '../components/ui';
import { Learn } from './Learn';
import { Practice } from './Practice';

/** Lessons and practice live under one roof: the Learn tab. */
export function LearnHub({ tab }: { tab: 'lessons' | 'practice' }) {
  const nav = useNavigate();
  return (
    <div>
      <PageHeader title="Learn" subtitle={tab === 'lessons' ? 'Five levels, from your first note to the stage.' : 'Daily routine, drills and games built for your level.'} />
      <Segmented value={tab} onChange={(v) => nav(v === 'lessons' ? '/learn' : '/learn/practice', { replace: true })} options={[{ value: 'lessons', label: 'Lessons' }, { value: 'practice', label: 'Practice' }]} />
      <div className="mt-2">{tab === 'lessons' ? <Learn embedded /> : <Practice embedded />}</div>
    </div>
  );
}
