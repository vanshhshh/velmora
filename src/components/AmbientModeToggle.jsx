import { useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'velmora_ambient_mode';
const NOTE_SETS = [
  [220.0, 277.18, 329.63],
  [196.0, 246.94, 329.63],
  [174.61, 220.0, 293.66],
  [164.81, 207.65, 277.18],
];

function playNote(audioContext, outputNode, frequency, startTime, duration = 3.5) {
  const oscillator = audioContext.createOscillator();
  const harmonics = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  const filterNode = audioContext.createBiquadFilter();

  oscillator.type = 'triangle';
  oscillator.frequency.setValueAtTime(frequency, startTime);

  harmonics.type = 'sine';
  harmonics.frequency.setValueAtTime(frequency * 2, startTime);

  filterNode.type = 'lowpass';
  filterNode.frequency.setValueAtTime(1800, startTime);
  filterNode.Q.setValueAtTime(0.35, startTime);

  gainNode.gain.setValueAtTime(0.0001, startTime);
  gainNode.gain.linearRampToValueAtTime(0.02, startTime + 0.45);
  gainNode.gain.exponentialRampToValueAtTime(0.011, startTime + 1.4);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  oscillator.connect(filterNode);
  harmonics.connect(filterNode);
  filterNode.connect(gainNode);
  gainNode.connect(outputNode);

  oscillator.start(startTime);
  harmonics.start(startTime);
  oscillator.stop(startTime + duration + 0.05);
  harmonics.stop(startTime + duration + 0.05);
}

export default function AmbientModeToggle({ light = false, className = '' }) {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === 'undefined') {
      return false;
    }

    return window.localStorage.getItem(STORAGE_KEY) === '1';
  });

  const contextRef = useRef(null);
  const masterRef = useRef(null);
  const intervalRef = useRef(null);
  const chordRef = useRef(0);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0');
    }
  }, [enabled]);

  useEffect(() => {
    async function enableAudio() {
      if (!contextRef.current) {
        const audioContext = new window.AudioContext();
        const master = audioContext.createGain();
        master.gain.value = 0.23;
        master.connect(audioContext.destination);

        contextRef.current = audioContext;
        masterRef.current = master;
      }

      if (contextRef.current.state === 'suspended') {
        await contextRef.current.resume();
      }

      const playChord = () => {
        const context = contextRef.current;
        const master = masterRef.current;
        if (!context || !master) {
          return;
        }

        const chord = NOTE_SETS[chordRef.current % NOTE_SETS.length];
        chord.forEach((frequency, index) => {
          playNote(context, master, frequency, context.currentTime + index * 0.12);
        });

        chordRef.current += 1;
      };

      playChord();
      intervalRef.current = window.setInterval(playChord, 4200);
    }

    if (enabled) {
      enableAudio();
    } else {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      if (contextRef.current?.state === 'running') {
        contextRef.current.suspend();
      }
    }

    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [enabled]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
      }

      if (contextRef.current && contextRef.current.state !== 'closed') {
        contextRef.current.close();
      }
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => setEnabled((prev) => !prev)}
      className={`border px-4 py-2 text-[10px] uppercase tracking-[0.2em] transition-all duration-[700ms] ease-out ${
        light
          ? 'border-cream/40 text-cream hover:border-muted-gold hover:text-muted-gold'
          : 'border-muted-gold/45 text-charcoal hover:bg-muted-gold/10'
      } ${className}`.trim()}
    >
      {enabled ? 'Ambient Mode On' : 'Enable Ambient Mode'}
    </button>
  );
}
