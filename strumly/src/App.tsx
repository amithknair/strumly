import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout, useTheme } from './components/Layout';
import { useStore } from './lib/store';
import { Onboarding } from './pages/Onboarding';
import { Home } from './pages/Home';
import { LearnHub } from './pages/LearnHub';
import { Songs } from './pages/Songs';
import { SongPage } from './pages/SongPage';
import { ModulePage } from './pages/ModulePage';
import { LessonPage } from './pages/LessonPage';
import { AssessmentPage } from './pages/AssessmentPage';
import { Practice } from './pages/Practice';
import { GamePlay } from './pages/games/GamePlay';
import { Achievements } from './pages/Achievements';
import { Tools } from './pages/Tools';
import { Profile } from './pages/Profile';

export default function App() {
  const onboarded = useStore((s) => s.onboarded);
  useTheme();
  if (!onboarded) return <Routes><Route path="*" element={<Onboarding />} /></Routes>;
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/learn" element={<LearnHub tab="lessons" />} />
        <Route path="/learn/practice" element={<LearnHub tab="practice" />} />
        <Route path="/songs" element={<Songs />} />
        <Route path="/songs/:id" element={<SongPage />} />
        <Route path="/songs/:id/:mode" element={<SongPage />} />
        <Route path="/learn/module/:id" element={<ModulePage />} />
        <Route path="/learn/lesson/:id" element={<LessonPage />} />
        <Route path="/learn/assessment/:id" element={<AssessmentPage />} />
        <Route path="/practice" element={<Navigate to="/learn/practice" replace />} />
        <Route path="/practice/session" element={<Practice />} />
        <Route path="/practice/play/:id" element={<GamePlay />} />
        <Route path="/challenges" element={<Navigate to="/practice" replace />} />
        <Route path="/challenges/play/:id" element={<Navigate to="/practice" replace />} />
        <Route path="/achievements" element={<Navigate to="/profile/achievements" replace />} />
        <Route path="/profile/achievements" element={<Achievements />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/tools/:tool" element={<Tools />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
