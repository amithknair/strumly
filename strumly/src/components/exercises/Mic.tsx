import { Capacitor } from '@capacitor/core';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { listener, type Frame, type ListenStatus } from '../../lib/listen';
import { midiToName } from '../../lib/music';
import { useStore } from '../../lib/store';
import type { ExerciseKind } from '../../lib/types';

interface MicCtx { enabled: boolean; status: ListenStatus; toggle: () => void; listening: boolean }
const Ctx = createContext<MicCtx>({ enabled: false, status: 'idle', toggle: () => {}, listening: false });

export const micSupported = (kind: ExerciseKind) => kind !== 'quiz';

export function MicProvider({ supported, children }: { supported: boolean; children: ReactNode }) {
  const micOn = useStore((s) => s.micOn);
  const setMic = useStore((s) => s.setMic);
  const [status, setStatus] = useState<ListenStatus>(listener.status);
  const enabled = supported && micOn;

  useEffect(() => listener.onStatus(setStatus), []);
  useEffect(() => {
    if (!enabled) { listener.stop(); return; }
    listener.start();
    return () => listener.stop();
  }, [enabled]);

  const toggle = () => setMic(!micOn);
  return <Ctx.Provider value={{ enabled, status, toggle, listening: enabled && status === 'listening' }}>{children}</Ctx.Provider>;
}

export const useMic = () => useContext(Ctx);

/** Subscribe to listener frames while the mic is on. The callback always sees the latest closure. */
export function useMicFrames(cb: (f: Frame) => void, active = true) {
  const { listening } = useMic();
  const ref = useRef(cb);
  ref.current = cb;
  useEffect(() => {
    if (!listening || !active) return;
    return listener.subscribe((f) => ref.current(f));
  }, [listening, active]);
  return listening && active;
}

/** Header control: toggle + live level and detected note */
export function MicChip() {
  const { enabled, status, toggle, listening } = useMic();
  const [level, setLevel] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  useMicFrames((f) => { setLevel(f.rms); setNote(f.midi !== null && f.clarity > 0.6 && f.rms > 0.012 ? midiToName(Math.round(f.midi)) : null); });
  return (
    <button onClick={toggle} className={`chip flex items-center gap-1.5 ${enabled ? 'bg-tint text-white' : 'bg-fill text-muted'}`} aria-pressed={enabled} title="Listen with the microphone">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
      {!enabled ? 'Mic' : status === 'starting' ? 'Starting' : status === 'denied' ? 'Blocked' : status === 'unsupported' ? 'No mic' : status === 'error' ? 'Mic error' : (
        <span className="flex items-center gap-1.5">
          <span className="inline-flex items-end gap-[2px] h-3">{[0.08, 0.16, 0.3].map((th, i) => <span key={i} className={`w-[3px] rounded-sm ${level > th ? 'bg-white' : 'bg-white/35'}`} style={{ height: 4 + i * 4 }} />)}</span>
          <span className="tabular-nums min-w-[2ch]">{note ?? ''}</span>
        </span>
      )}
      {listening && <span className="sr-only">listening</span>}
    </button>
  );
}

const NATIVE = Capacitor.isNativePlatform();

/** Status line shown under the title when the mic is enabled */
export function MicHint({ text }: { text: string }) {
  const { enabled, status } = useMic();
  if (!enabled) return null;
  if (status === 'denied') return <p className="text-footnote text-sys-red mb-3">{NATIVE ? 'Microphone access is off for Strumly. Allow it in the Settings app (Privacy & Security › Microphone), then turn the mic on again.' : 'Microphone access was blocked. Allow it for this site in your browser, then turn the mic on again.'}</p>;
  if (status === 'unsupported') return <p className="text-footnote text-sys-red mb-3">{NATIVE ? 'No microphone is available on this device.' : 'This browser cannot access a microphone.'}</p>;
  if (status === 'error') return <p className="text-footnote text-sys-red mb-3">The microphone could not be started. Make sure no other app is using it, then turn the mic on again.</p>;
  return <p className="text-footnote text-tint mb-3">{text}</p>;
}

/** Inline toast-like feedback for what the mic heard */
export function Heard({ text, ok }: { text: string | null; ok?: boolean | null }) {
  if (!text) return null;
  return <div className={`mt-3 rounded-[10px] px-3 py-2 text-subhead font-semibold text-center animate-pop ${ok === true ? 'bg-sys-green/15 text-sys-green' : ok === false ? 'bg-sys-red/15 text-sys-red' : 'bg-fill text-muted'}`}>{text}</div>;
}
