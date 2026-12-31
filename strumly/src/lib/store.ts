import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Profile, LessonProgress, AssessmentResult, PracticeSession, ChallengeScore, Theme, SongProgress } from './types';
import type { Song } from '../data/songs';
import { BADGES, daysBetween, todayISO } from './gamification';

export interface StrumlyState {
  // profile
  profile: Profile | null;
  onboarded: boolean;
  placementDone: boolean;
  startLevel: number; // 1-based
  theme: Theme;
  soundOn: boolean;
  micOn: boolean;

  // progress
  xp: number;
  lessons: Record<string, LessonProgress>;
  assessments: Record<string, AssessmentResult>;
  chordsLearned: string[];
  badges: Record<string, string>; // badgeId -> earnedAt
  sessions: PracticeSession[];
  challenges: Record<string, ChallengeScore>;
  dailyChallengeDone: string | null; // ISO date
  streak: number;
  bestStreak: number;
  lastActive: string | null;
  goalHits: number;
  toolsUsed: string[];
  customRoutine: string[]; // drill ids
  newBadges: string[]; // queue for toast display
  songs: Record<string, Song>;        // songs the learner added
  songProgress: Record<string, SongProgress>;
  recentSongs: string[];              // most recent first
  pinnedSongs: string[];              // songs being worked on right now
  strumLevel: 'beginner' | 'intermediate' | 'expert'; // how song sheets are written
  songLists: Record<string, string[]>; // label -> song ids, e.g. 'Party surprise'

  // actions
  setProfile: (p: Profile) => void;
  finishOnboarding: (startLevel: number, placementDone: boolean) => void;
  setTheme: (t: Theme) => void;
  setStrumLevel: (l: 'beginner' | 'intermediate' | 'expert') => void;
  setSound: (b: boolean) => void;
  setMic: (b: boolean) => void;
  completeLesson: (lessonId: string, score: number, xp: number, minutes: number, label: string) => void;
  recordAssessment: (id: string, score: number, passMark: number, xp: number, label: string) => boolean;
  learnChords: (ids: string[]) => void;
  logSession: (s: Omit<PracticeSession, 'date'>) => void;
  recordChallenge: (gameId: string, score: number, xp: number, isDaily: boolean) => void;
  markToolUsed: (tool: string) => void;
  setCustomRoutine: (ids: string[]) => void;
  popBadges: () => void;
  addSong: (song: Song) => void;
  removeSong: (id: string) => void;
  openSong: (id: string) => void;
  togglePin: (id: string) => void;
  setSongInList: (label: string, id: string, on: boolean) => void;
  renameList: (from: string, to: string) => void;
  deleteList: (label: string) => void;
  recordSong: (id: string, kind: 'play' | 'drill', score: number, minutes: number, xp: number, label: string) => void;
  resetProgress: () => void;
  resetAll: () => void;
}

const initialProgress = {
  xp: 0,
  lessons: {},
  assessments: {},
  chordsLearned: [],
  badges: {},
  sessions: [],
  challenges: {},
  dailyChallengeDone: null,
  streak: 0,
  bestStreak: 0,
  lastActive: null,
  goalHits: 0,
  toolsUsed: [],
  customRoutine: [],
  newBadges: [],
  songProgress: {},
  recentSongs: [],
  pinnedSongs: [],
  strumLevel: 'beginner' as const,
  songLists: {},
};

export const useStore = create<StrumlyState>()(
  persist(
    (set, get) => {
      /** touch streak + award badges; call after any activity */
      const touch = (extra: Partial<StrumlyState> = {}) => {
        const s = get();
        const today = todayISO();
        let streak = s.streak;
        if (s.lastActive !== today) {
          if (s.lastActive && daysBetween(s.lastActive, today) === 1) streak += 1;
          else if (!s.lastActive || daysBetween(s.lastActive, today) > 1) streak = 1;
        }
        const bestStreak = Math.max(s.bestStreak, streak);
        set({ ...extra, streak, bestStreak, lastActive: today });
        awardBadges();
      };

      const awardBadges = () => {
        const s = get();
        const earned = { ...s.badges };
        const fresh: string[] = [];
        const give = (id: string, cond: boolean) => {
          if (cond && !earned[id]) {
            earned[id] = new Date().toISOString();
            fresh.push(id);
          }
        };
        const lessonCount = Object.keys(s.lessons).length;
        const passedAssessments = Object.values(s.assessments).filter((a) => a.passedAt).length;
        const totalMinutes = s.sessions.reduce((a, b) => a + b.minutes, 0);
        const plays = Object.values(s.challenges).reduce((a, b) => a + b.plays, 0);
        const hour = new Date().getHours();

        give('first-lesson', lessonCount >= 1);
        give('five-lessons', lessonCount >= 5);
        give('twenty-lessons', lessonCount >= 20);
        give('fifty-lessons', lessonCount >= 50);
        give('first-module', passedAssessments >= 1);
        give('streak-3', s.streak >= 3);
        give('streak-7', s.streak >= 7);
        give('streak-30', s.streak >= 30);
        give('streak-100', s.streak >= 100);
        give('xp-500', s.xp >= 500);
        give('xp-2500', s.xp >= 2500);
        give('xp-10000', s.xp >= 10000);
        give('perfect-quiz', Object.values(s.assessments).some((a) => a.bestScore >= 1));
        give('chord-10', s.chordsLearned.length >= 10);
        give('chord-25', s.chordsLearned.length >= 25);
        give('challenge-first', plays >= 1);
        give('challenge-10', plays >= 10);
        give('daily-challenge', !!s.dailyChallengeDone);
        give('tuner', s.toolsUsed.includes('tuner'));
        give('metronome', s.toolsUsed.includes('metronome'));
        give('practice-60', totalMinutes >= 60);
        give('practice-600', totalMinutes >= 600);
        give('night-owl', hour >= 23 && s.sessions.length > 0);
        give('early-bird', hour < 7 && s.sessions.length > 0);
        give('goal-crusher', s.goalHits >= 7);
        // level completion badges are awarded from the curriculum module (needs data) – see completeLevelBadge
        if (fresh.length) set({ badges: earned, newBadges: [...s.newBadges, ...fresh] });
      };

      const checkGoal = (sessions: PracticeSession[], dailyMinutes: number, prevGoalHits: number, todayBefore: number) => {
        const today = todayISO();
        const todayMinutes = sessions.filter((x) => x.date === today).reduce((a, b) => a + b.minutes, 0);
        return todayBefore < dailyMinutes && todayMinutes >= dailyMinutes ? prevGoalHits + 1 : prevGoalHits;
      };

      const addSession = (s: Omit<PracticeSession, 'date'>) => {
        const st = get();
        const today = todayISO();
        const before = st.sessions.filter((x) => x.date === today).reduce((a, b) => a + b.minutes, 0);
        const sessions = [...st.sessions, { ...s, date: today }].slice(-2000);
        const goalHits = checkGoal(sessions, st.profile?.dailyMinutes ?? 10, st.goalHits, before);
        return { sessions, goalHits };
      };

      return {
        profile: null,
        onboarded: false,
        placementDone: false,
        startLevel: 1,
        theme: 'system' as Theme,
        soundOn: true,
        micOn: false,
        ...initialProgress,
        songs: {},

        setProfile: (p) => set({ profile: p }),
        finishOnboarding: (startLevel, placementDone) => set({ onboarded: true, startLevel, placementDone }),
        setTheme: (theme) => set({ theme }),
        setStrumLevel: (strumLevel) => set({ strumLevel }),
        setSound: (soundOn) => set({ soundOn }),
        setMic: (micOn) => set({ micOn }),

        completeLesson: (lessonId, score, xp, minutes, label) => {
          const s = get();
          const prev = s.lessons[lessonId];
          const gain = prev ? Math.round(xp * 0.25) : xp; // replays earn a quarter
          const { sessions, goalHits } = addSession({ minutes, xp: gain, kind: 'lesson', label });
          touch({
            xp: s.xp + gain,
            lessons: { ...s.lessons, [lessonId]: { completedAt: new Date().toISOString(), score: Math.max(score, prev?.score ?? 0) } },
            sessions,
            goalHits,
          });
        },

        recordAssessment: (id, score, passMark, xp, label) => {
          const s = get();
          const prev = s.assessments[id] ?? { attempts: 0, bestScore: 0 };
          const passed = score >= passMark;
          const firstPass = passed && !prev.passedAt;
          const gain = firstPass ? xp : passed ? Math.round(xp * 0.2) : 0;
          const { sessions, goalHits } = addSession({ minutes: 5, xp: gain, kind: 'assessment', label });
          touch({
            xp: s.xp + gain,
            assessments: {
              ...s.assessments,
              [id]: { attempts: prev.attempts + 1, bestScore: Math.max(prev.bestScore, score), passedAt: prev.passedAt ?? (passed ? new Date().toISOString() : undefined) },
            },
            sessions,
            goalHits,
          });
          return passed;
        },

        learnChords: (ids) => {
          const s = get();
          const setIds = new Set(s.chordsLearned);
          ids.forEach((i) => setIds.add(i));
          if (setIds.size !== s.chordsLearned.length) touch({ chordsLearned: [...setIds] });
        },

        logSession: (sess) => {
          const s = get();
          const { sessions, goalHits } = addSession(sess);
          touch({ xp: s.xp + sess.xp, sessions, goalHits });
        },

        recordChallenge: (gameId, score, xp, isDaily) => {
          const s = get();
          const prev = s.challenges[gameId] ?? { gameId, best: 0, plays: 0, lastPlayed: '' };
          const { sessions, goalHits } = addSession({ minutes: 2, xp, kind: 'challenge', label: gameId });
          touch({
            xp: s.xp + xp,
            challenges: { ...s.challenges, [gameId]: { gameId, best: Math.max(prev.best, score), plays: prev.plays + 1, lastPlayed: new Date().toISOString() } },
            dailyChallengeDone: isDaily ? todayISO() : s.dailyChallengeDone,
            sessions,
            goalHits,
          });
        },

        markToolUsed: (tool) => {
          const s = get();
          if (!s.toolsUsed.includes(tool)) touch({ toolsUsed: [...s.toolsUsed, tool] });
        },
        setCustomRoutine: (ids) => set({ customRoutine: ids }),
        popBadges: () => set({ newBadges: [] }),
        addSong: (song) => set((s) => ({ songs: { ...s.songs, [song.id]: { ...song, custom: true, addedAt: new Date().toISOString() } } })),
        removeSong: (id) => set((s) => { const songs = { ...s.songs }; delete songs[id]; const songLists = Object.fromEntries(Object.entries(s.songLists).map(([k, v]) => [k, v.filter((x) => x !== id)])); return { songs, songLists, recentSongs: s.recentSongs.filter((x) => x !== id), pinnedSongs: s.pinnedSongs.filter((x) => x !== id) }; }),
        openSong: (id) => set((s) => ({ recentSongs: [id, ...s.recentSongs.filter((x) => x !== id)].slice(0, 8) })),
        togglePin: (id) => set((s) => ({ pinnedSongs: s.pinnedSongs.includes(id) ? s.pinnedSongs.filter((x) => x !== id) : [id, ...s.pinnedSongs] })),
        setSongInList: (label, id, on) => set((s) => {
          const name = label.trim();
          if (!name) return {};
          const cur = s.songLists[name] ?? [];
          const next = on ? (cur.includes(id) ? cur : [...cur, id]) : cur.filter((x) => x !== id);
          return { songLists: { ...s.songLists, [name]: next } };
        }),
        renameList: (from, to) => set((s) => { const name = to.trim(); if (!name || name === from) return {}; const lists = { ...s.songLists }; const ids = lists[from] ?? []; delete lists[from]; lists[name] = [...new Set([...(lists[name] ?? []), ...ids])]; return { songLists: lists }; }),
        deleteList: (label) => set((s) => { const lists = { ...s.songLists }; delete lists[label]; return { songLists: lists }; }),
        recordSong: (id, kind, score, minutes, xp, label) => {
          const s = get();
          const prev = s.songProgress[id] ?? { plays: 0, drillBest: 0, playBest: 0, minutes: 0, lastPlayed: '' };
          const { sessions, goalHits } = addSession({ minutes, xp, kind: 'song', label });
          touch({
            xp: s.xp + xp,
            sessions,
            goalHits,
            songProgress: { ...s.songProgress, [id]: { plays: prev.plays + (kind === 'play' ? 1 : 0), drillBest: kind === 'drill' ? Math.max(prev.drillBest, score) : prev.drillBest, playBest: kind === 'play' ? Math.max(prev.playBest, score) : prev.playBest, minutes: prev.minutes + minutes, lastPlayed: new Date().toISOString() } },
            recentSongs: [id, ...s.recentSongs.filter((x) => x !== id)].slice(0, 8),
          });
        },
        resetProgress: () => set({ ...initialProgress }),
        resetAll: () => set({ profile: null, onboarded: false, placementDone: false, startLevel: 1, songs: {}, ...initialProgress }),
      };
    },
    { name: 'strumly-v1' },
  ),
);

/** Award a level-completion badge (called from curriculum-aware code). */
export function awardLevelBadge(levelNumber: number) {
  const s = useStore.getState();
  const id = `level-${levelNumber}`;
  if (BADGES.some((b) => b.id === id) && !s.badges[id]) {
    useStore.setState({ badges: { ...s.badges, [id]: new Date().toISOString() }, newBadges: [...s.newBadges, id] });
  }
}

// ---------- derived helpers ----------
export function todayMinutes(sessions: PracticeSession[]) {
  const t = todayISO();
  return sessions.filter((s) => s.date === t).reduce((a, b) => a + b.minutes, 0);
}
export function minutesByDay(sessions: PracticeSession[], days: number) {
  const out: { date: string; minutes: number; xp: number }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = todayISO(d);
    const day = sessions.filter((s) => s.date === key);
    out.push({ date: key, minutes: day.reduce((a, b) => a + b.minutes, 0), xp: day.reduce((a, b) => a + b.xp, 0) });
  }
  return out;
}

/** 0..1 mastery of a song: play-along runs and accuracy, plus the practice drills. */
export function songMastery(p?: SongProgress) {
  if (!p) return 0;
  const plays = Math.min(1, p.plays / 5);
  return Math.min(1, 0.35 * plays + 0.35 * p.playBest + 0.3 * p.drillBest);
}
