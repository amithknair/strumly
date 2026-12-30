import { useEffect, useRef, useState } from 'react';
import { freqToMidi, midiToName, midiToFreq, OPEN_STRING_MIDI, STRING_NAMES } from '../../lib/music';
import { playMidi } from '../../lib/audio';
import { useStore } from '../../lib/store';

/** Autocorrelation pitch detection (ACF2+) */
function detectPitch(buf: Float32Array, sampleRate: number): number {
  const SIZE = buf.length;
  let rms = 0;
  for (let i = 0; i < SIZE; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / SIZE);
  if (rms < 0.01) return -1;
  let r1 = 0, r2 = SIZE - 1;
  const thres = 0.2;
  for (let i = 0; i < SIZE / 2; i++) if (Math.abs(buf[i]) < thres) { r1 = i; break; }
  for (let i = 1; i < SIZE / 2; i++) if (Math.abs(buf[SIZE - i]) < thres) { r2 = SIZE - i; break; }
  const b = buf.slice(r1, r2);
  const N = b.length;
  const c = new Float32Array(N).fill(0);
  for (let i = 0; i < N; i++) for (let j = 0; j < N - i; j++) c[i] += b[j] * b[j + i];
  let d = 0;
  while (d < N - 1 && c[d] > c[d + 1]) d++;
  let maxval = -1, maxpos = -1;
  for (let i = d; i < N; i++) if (c[i] > maxval) { maxval = c[i]; maxpos = i; }
  let T0 = maxpos;
  if (T0 <= 0) return -1;
  const x1 = c[T0 - 1], x2 = c[T0], x3 = c[T0 + 1] ?? x2;
  const a = (x1 + x3 - 2 * x2) / 2, bb = (x3 - x1) / 2;
  if (a) T0 = T0 - bb / (2 * a);
  return sampleRate / T0;
}

export function Tuner() {
  const [on, setOn] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [freq, setFreq] = useState<number | null>(null);
  const [smooth, setSmooth] = useState<number | null>(null);
  const markToolUsed = useStore((s) => s.markToolUsed);
  const raf = useRef<number>(0);
  const ctxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const start = async () => {
    setErr(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      streamRef.current = stream;
      const ac = new AudioContext();
      ctxRef.current = ac;
      const src = ac.createMediaStreamSource(stream);
      const analyser = ac.createAnalyser();
      analyser.fftSize = 2048;
      src.connect(analyser);
      const buf = new Float32Array(analyser.fftSize);
      let last: number | null = null;
      const loop = () => {
        analyser.getFloatTimeDomainData(buf);
        const f = detectPitch(buf, ac.sampleRate);
        if (f > 60 && f < 1200) {
          setFreq(f);
          last = last === null ? f : last * 0.7 + f * 0.3;
          setSmooth(last);
        } else {
          setFreq(null);
        }
        raf.current = requestAnimationFrame(loop);
      };
      loop();
      setOn(true);
      markToolUsed('tuner');
    } catch (e) {
      setErr('Microphone access is needed for the tuner. Allow it in your browser and try again.');
      console.error(e);
    }
  };
  const stop = () => {
    cancelAnimationFrame(raf.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    ctxRef.current?.close();
    setOn(false); setFreq(null); setSmooth(null);
  };
  useEffect(() => () => { cancelAnimationFrame(raf.current); streamRef.current?.getTracks().forEach((t) => t.stop()); ctxRef.current?.close(); }, []);

  const midi = smooth ? freqToMidi(smooth) : null;
  const nearest = midi !== null ? Math.round(midi) : null;
  const cents = midi !== null && nearest !== null ? Math.round((midi - nearest) * 100) : 0;
  const inTune = Math.abs(cents) <= 5;
  const nearestString = nearest !== null ? OPEN_STRING_MIDI.reduce((best, m, i) => (Math.abs(m - nearest) < Math.abs(OPEN_STRING_MIDI[best] - nearest) ? i : best), 0) : null;

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <div className="card p-6 text-center">
        <div className="label">Chromatic tuner</div>
        <div className="my-5">
          <div className={`text-7xl font-black tabular-nums transition-colors ${smooth ? (inTune ? 'text-brand-green' : 'text-ink') : 'text-muted/40'}`}>{nearest !== null ? midiToName(nearest) : '–'}</div>
          <div className="text-sm font-bold text-muted mt-1">{freq ? `${freq.toFixed(1)} Hz` : on ? 'Pluck a string…' : 'Tuner off'}</div>
        </div>
        {/* needle */}
        <div className="relative h-20 mx-auto max-w-sm">
          <div className="absolute inset-x-0 top-8 h-2 rounded-full bg-gradient-to-r from-brand-red via-brand-green to-brand-red opacity-60" />
          <div className="absolute left-1/2 top-4 -translate-x-1/2 w-1 h-10 bg-ink/40 rounded" />
          {[-50, -25, 25, 50].map((c) => <div key={c} className="absolute top-6 w-0.5 h-6 bg-ink/20" style={{ left: `calc(50% + ${c}% * 0.9)` }} />)}
          {smooth && <div className={`absolute top-2 w-2 h-14 rounded-full transition-all duration-100 ${inTune ? 'bg-brand-green' : 'bg-brand-orange'}`} style={{ left: `calc(50% + ${Math.max(-50, Math.min(50, cents)) * 0.9}% - 4px)` }} />}
          <div className="absolute inset-x-0 -bottom-1 flex justify-between text-[10px] font-bold text-muted px-2"><span>♭ flat</span><span className={inTune && smooth ? 'text-brand-green' : ''}>{smooth ? `${cents > 0 ? '+' : ''}${cents}¢` : ''}</span><span>sharp ♯</span></div>
        </div>
        {smooth && <div className={`mt-4 chip ${inTune ? 'bg-brand-green/15 text-brand-green' : cents < 0 ? 'bg-brand-orange/15 text-brand-orange' : 'bg-brand-purple/15 text-brand-purple dark:text-brand-yellow'}`}>{inTune ? '✓ In tune' : cents < 0 ? '↑ Tighten – too flat' : '↓ Loosen – too sharp'}</div>}
        {err && <p className="text-sm font-bold text-brand-red mt-3">{err}</p>}
        <button onClick={on ? stop : start} className={`${on ? 'btn-ghost' : 'btn-primary'} w-full mt-5 h-12`}>{on ? '■ Stop tuner' : '🎤 Start tuner'}</button>
      </div>
      <div className="card p-6">
        <div className="label mb-3">Reference tones · standard tuning</div>
        <div className="grid grid-cols-6 gap-2">
          {OPEN_STRING_MIDI.map((m, i) => (
            <button key={m} onClick={() => playMidi(m, 0, 2.5)} className={`rounded-xl py-4 flex flex-col items-center font-black transition active:scale-95 ${nearestString === i && smooth ? (inTune ? 'bg-brand-green text-white' : 'bg-brand-orange text-white') : 'bg-surface2 hover:bg-line/60'}`}>
              <span className="text-xl">{STRING_NAMES[i]}</span>
              <span className="text-[10px] opacity-70">{midiToFreq(m).toFixed(1)}</span>
            </button>
          ))}
        </div>
        <p className="text-xs text-muted font-semibold mt-3">Tap a string to hear its reference pitch. Thickest string (low E) on the left.</p>
        <div className="mt-5 space-y-2 text-sm font-semibold text-ink/90">
          <div className="font-extrabold">How to tune</div>
          <p>1. Pluck one string clearly and let it ring.</p>
          <p>2. If the needle is left (flat), tighten the peg. Right (sharp), loosen it.</p>
          <p>3. Always finish by tuning <em>up</em> to the note for stability.</p>
          <p>4. Repeat for all six strings, then check them again – tuning one affects the others slightly.</p>
        </div>
      </div>
    </div>
  );
}
