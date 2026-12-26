import React, { createContext, useContext, useCallback, useState, useEffect, useMemo } from 'react';
import { audioEngine, MetronomeSound, METRONOME_SOUNDS } from '../services/audioEngine';
import { useSynth } from './SynthContext';

interface MetronomeContextValue {
  isMetronomeOn: boolean;
  setIsMetronomeOn: (v: boolean | ((p: boolean) => boolean)) => void;
  bpm: number;
  setBpm: (v: number) => void;
  /** The tempo of the loaded lesson. It stands in for the player's own tempo until set back to null. */
  setPieceBpm: (v: number | null) => void;
  metronomeSound: MetronomeSound;
  setMetronomeSound: (v: MetronomeSound) => void;
  METRONOME_SOUNDS: typeof METRONOME_SOUNDS;
}

const MetronomeContext = createContext<MetronomeContextValue | null>(null);

const readMetronomePreferences = (): { bpm: number; sound: MetronomeSound } => {
  try {
    const parsed = JSON.parse(localStorage.getItem('keypiano.metronome.v1') ?? '{}') as Record<string, unknown>;
    const bpm = typeof parsed.bpm === 'number' ? Math.max(40, Math.min(240, parsed.bpm)) : 120;
    const sound = METRONOME_SOUNDS.some(item => item.id === parsed.sound)
      ? parsed.sound as MetronomeSound
      : 'beep';
    return { bpm, sound };
  } catch {
    return { bpm: 120, sound: 'beep' };
  }
};

export const MetronomeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { ensureAudioStarted } = useSynth();
  const [initialPreferences] = useState(readMetronomePreferences);

  const [isMetronomeOn, setIsMetronomeOn] = useState(false);
  const [ownBpm, setOwnBpm] = useState(initialPreferences.bpm);
  const [pieceBpm, setPieceBpm] = useState<number | null>(null);
  const isPieceTempo = pieceBpm !== null;
  const bpm = pieceBpm ?? ownBpm;
  const setBpm = useCallback((value: number) => {
    if (isPieceTempo) setPieceBpm(value);
    else setOwnBpm(value);
  }, [isPieceTempo]);
  const [metronomeSound, setMetronomeSound] = useState<MetronomeSound>(initialPreferences.sound);

  useEffect(() => {
    if (!isMetronomeOn) {
      audioEngine.setBPM(bpm);
      audioEngine.stopMetronome();
      return;
    }
    // Turning the metronome on is itself a user gesture, so it can be the
    // interaction that unlocks audio.
    let isCancelled = false;
    ensureAudioStarted().then(isReady => {
      if (isCancelled || !isReady) return;
      audioEngine.setBPM(bpm);
      audioEngine.startMetronome(bpm);
    });
    return () => { isCancelled = true; };
  }, [isMetronomeOn, bpm, ensureAudioStarted]);

  useEffect(() => {
    audioEngine.setMetronomeSound(metronomeSound);
    try {
      localStorage.setItem('keypiano.metronome.v1', JSON.stringify({ bpm: ownBpm, sound: metronomeSound }));
    } catch {
      // Preferences remain available for the current session.
    }
  }, [ownBpm, metronomeSound]);

  // The metronome timer lives in the audio engine, not in React state, so it
  // has to be stopped explicitly when this provider goes away.
  useEffect(() => () => { audioEngine.stopMetronome(); }, []);

  const value = useMemo(() => ({
    isMetronomeOn, setIsMetronomeOn,
    bpm, setBpm, setPieceBpm,
    metronomeSound, setMetronomeSound,
    METRONOME_SOUNDS,
  }), [isMetronomeOn, bpm, setBpm, metronomeSound]);

  return (
    <MetronomeContext.Provider value={value}>
      {children}
    </MetronomeContext.Provider>
  );
};

export function useMetronome() {
  const ctx = useContext(MetronomeContext);
  if (!ctx) throw new Error('useMetronome must be used within MetronomeProvider');
  return ctx;
}
