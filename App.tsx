import React, { useEffect, useState, useCallback, useRef, useMemo } from 'react';
import ComputerKeyboard from './components/ComputerKeyboard';
import PianoKeyboard from './components/PianoKeyboard';
import StaveVisualizer from './components/StaveVisualizer';
import WaterfallVisualizer from './components/WaterfallVisualizer';
import LandscapePrompt from './components/LandscapePrompt';
import Toast from './components/Toast';
import Toolbar, { preventMouseFocus } from './components/Toolbar';
import StatusBar from './components/StatusBar';
import SettingsPanel from './components/SettingsPanel';
import InfoModal from './components/InfoModal';
import TakesPanel from './components/TakesPanel';
import FingeringCoach from './components/FingeringCoach';
import TranscriptionStatus from './components/TranscriptionStatus';
import PianoRoll from './components/PianoRoll';
import PracticeHud from './components/PracticeHud';
import LearnView from './components/LearnView';
import ResultCard, { type PracticeResult } from './components/ResultCard';
import { SettingsProvider, useSettings } from './contexts/SettingsContext';
import { SynthProvider, useSynth } from './contexts/SynthContext';
import { MetronomeProvider, useMetronome } from './contexts/MetronomeContext';
import { audioEngine } from './services/audioEngine';
import { generateMidiFile, parseMidiFile } from './services/midiIO';
import { NbsEmptyError, parseNbsFile } from './services/nbsIO';
import { AUDIO_ACCEPT, AudioTooLongError, AudioUnreadableError, MAX_AUDIO_MINUTES, isAudioFile } from './services/audioFile';
import { getTransposedNote } from './constants';
import { Loader2, Minimize } from 'lucide-react';
import { TriggerNote, type RecordedEvent, type MainView, type AutoCaptureMode } from './types';
import { useMidiDevice } from './hooks/useMidiDevice';
import { useAudioScheduler } from './hooks/useAudioScheduler';
import { useKeyboardInput } from './hooks/useKeyboardInput';
import { useMediaQuery } from './hooks/useMediaQuery';
import { useRecordingState } from './hooks/useRecordingState';
import { useTakeHistory } from './hooks/useTakeHistory';
import { useAudioTranscription } from './hooks/useAudioTranscription';
import { useStoredFlag } from './hooks/useStoredFlag';
import { useProgress } from './hooks/useProgress';
import { usePracticeScore, type PracticeSummary } from './hooks/usePracticeScore';
import { isSamePiece, useLessonPlayer, type ActiveLesson, type LessonMode } from './hooks/useLessonPlayer';
import { useLessonSettings } from './hooks/useLessonSettings';
import { suggestOctave } from './services/autoFingering';
import { useFingeringPlan } from './hooks/useFingeringPlan';
import { EMPTY_INSTRUCTION, type GuideInstruction } from './services/practiceGuide';
import { LESSONS, resultKey } from './services/songbook';

// ─── Inner App (consumes contexts) ──────────────────────────────

const MAX_TRIGGER_NOTES = 500;
const WAIT_MODE_STORAGE_KEY = 'keypiano.waitMode.v1';
// Full-size keyboards can combine altered main-block notes with fixed-pitch
// numpad notes; players without a numpad can opt out in Settings.
// v1 saved its old laptop default as "off" even without a user choice. Start
// the full-size default once in v2, then remember explicit changes as before.
const NUMPAD_HINTS_STORAGE_KEY = 'keypiano.numpadHints.v2';
const WRONG_FLASH_MS = 300;
const LESSON_IDS = LESSONS.map(lesson => lesson.id);

const formatOctave = (octave: number) => (octave > 0 ? `+${octave}` : String(octave));

const isInteractiveTarget = (target: EventTarget | null): boolean => {
  if (!(target instanceof HTMLElement)) return false;
  const tagName = target.tagName.toLowerCase();
  return (
    target.isContentEditable ||
    ['input', 'textarea', 'select', 'button'].includes(tagName) ||
    target.closest('[contenteditable="true"], input, textarea, select, button, [role="button"]') !== null
  );
};

// Inputs that take typed text; every other control is a click target.
const NON_TEXT_INPUT_TYPES = new Set(['button', 'checkbox', 'color', 'file', 'image', 'radio', 'range', 'reset', 'submit']);
const isTextEntryTarget = (target: HTMLElement): boolean => (
  target.isContentEditable
  || target instanceof HTMLTextAreaElement
  || (target instanceof HTMLInputElement && !NON_TEXT_INPUT_TYPES.has(target.type))
);

const EMPTY_GUIDE = new Map<string, number>();

const initialView = (): MainView => {
  const requested = new URLSearchParams(window.location.search).get('view');
  return requested === 'arrange' || requested === 'learn' ? requested : 'keyboard';
};

const AppInner: React.FC = () => {
  const { theme, t, language, isZenMode, setIsZenMode } = useSettings();
  const {
    isLoading, ensureAudioStarted, currentInstrument, keyVelocity, setKeyVelocity,
    transposeBase, setTransposeBase, octaveShift, setOctaveShift,
    cycleSustain, synthStateRef, toast, setToast,
  } = useSynth();
  const { setIsMetronomeOn, bpm } = useMetronome();

  // View state
  const [mainView, setMainView] = useState<MainView>(initialView);
  const [autoCapture, setAutoCapture] = useState(true);
  const [autoCaptureMode, setAutoCaptureMode] = useState<AutoCaptureMode>('continuous');
  const [showStandardPiano, setShowStandardPiano] = useState(true);
  const [showArrangePiano, setShowArrangePiano] = useState(false);
  const showPiano = mainView === 'arrange' ? showArrangePiano : showStandardPiano;
  const setShowPiano = useCallback((visible: boolean) => {
    if (mainView === 'arrange') setShowArrangePiano(visible);
    else setShowStandardPiano(visible);
  }, [mainView]);
  const [pianoHeight, setPianoHeight] = useState(180);
  const [isToolbarOpen, setIsToolbarOpen] = useState(true);
  const [isPortraitMobile, setIsPortraitMobile] = useState(false);
  const [isPracticeMode, setPracticeFlag] = useState(false);
  // On by default: waiting is what makes practice usable while learning a piece.
  const [isWaitMode, setIsWaitMode] = useStoredFlag(WAIT_MODE_STORAGE_KEY);
  const [useNumpadHints, setUseNumpadHints] = useStoredFlag(NUMPAD_HINTS_STORAGE_KEY);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);

  // UI panels
  const [showInfo, setShowInfo] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showTakes, setShowTakes] = useState(false);
  const [practiceResult, setPracticeResult] = useState<PracticeResult | null>(null);
  const takesButtonRef = useRef<HTMLButtonElement>(null);
  const closeTakes = useCallback(() => setShowTakes(false), []);
  const settingsRef = useRef<HTMLDivElement>(null);
  const settingsButtonRef = useRef<HTMLButtonElement>(null);
  const infoButtonRef = useRef<HTMLButtonElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const closeSettings = useCallback(() => setShowSettings(false), []);
  const closeInfo = useCallback(() => setShowInfo(false), []);

  // Recording state (useReducer-based)
  const {
    isRecording, isRecordingPaused, recordedEvents, recordingStartTime, elapsedTime, readRecordingTime,
    recordingRef, captureEvent, startAppendRecording, sessionRef, stopRecording,
    stopAndReset: recordingStopAndReset,
    toggleRecording: recordingToggle,
    loadMidiEvents,
    dispatch: recordingDispatch,
  } = useRecordingState();

  // Visualization state
  const [triggerNotes, setTriggerNotesRaw] = useState<TriggerNote[]>([]);
  const setTriggerNotes = useCallback((updater: (prev: TriggerNote[]) => TriggerNote[]) => {
    setTriggerNotesRaw(prev => {
      const next = updater(prev);
      return next.length > MAX_TRIGGER_NOTES ? next.slice(next.length - MAX_TRIGGER_NOTES) : next;
    });
  }, []);
  const [playbackKeys, setPlaybackKeys] = useState<Set<string>>(new Set());
  const [playbackNotes, setPlaybackNotes] = useState<Set<string>>(new Set());
  const [guideKeys, setGuideKeys] = useState<Map<string, number>>(EMPTY_GUIDE);
  const [guideNotes, setGuideNotes] = useState<Map<string, number>>(EMPTY_GUIDE);
  const [guideInstruction, setGuideInstruction] = useState<GuideInstruction>(EMPTY_INSTRUCTION);
  const [playbackTempTranspose, setPlaybackTempTranspose] = useState(0);
  const [activeMouseNotes, setActiveMouseNotes] = useState<Set<string>>(new Set());
  const [activeMidiNotes, setActiveMidiNotes] = useState<Set<string>>(new Set());

  // Responsive
  const isNarrowViewport = useMediaQuery('(max-width: 1023px)');
  useEffect(() => { setShowStandardPiano(!isNarrowViewport); setPianoHeight(isNarrowViewport ? 120 : Math.min(230, Math.round(window.innerHeight * 0.25))); setIsToolbarOpen(!isNarrowViewport); }, [isNarrowViewport]);

  useEffect(() => {
    const checkLayout = () => { const w = window.innerWidth; setIsPortraitMobile(window.innerHeight > w && w < 1024); };
    checkLayout(); window.addEventListener('resize', checkLayout); return () => window.removeEventListener('resize', checkLayout);
  }, []);

  // Close settings on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (showSettings && settingsRef.current && !settingsRef.current.contains(e.target as Node) && !settingsButtonRef.current?.contains(e.target as Node)) setShowSettings(false);
    };
    document.addEventListener('mousedown', handler); return () => document.removeEventListener('mousedown', handler);
  }, [showSettings]);

  // Keyboard hook
  const {
    activeKeys, setActiveKeys, keymapId, setKeymapId, currentKeyMap, tempTranspose,
    handleKeyDown, handleKeyUp, getEffectiveTranspose, activeKeysRef, resetKeyboardState,
  } = useKeyboardInput('freepiano');
  // Keys for imported notes, chosen once per piece, keymap and transposition
  // so a hinted note never jumps to another key while it approaches.
  const fingeringOptions = useMemo(() => ({ useNumpad: useNumpadHints }), [useNumpadHints]);
  const { plan: fingeringPlan, isPlanning, failed: fingeringFailed } = useFingeringPlan(
    recordedEvents, currentKeyMap, transposeBase + octaveShift * 12, fingeringOptions,
  );
  const keyAssignments = fingeringPlan.assignments;
  const hasImportedNotes = useMemo(() => recordedEvents.some(evt => evt.type === 'on' && !evt.code), [recordedEvents]);
  const octaveAdvice = useMemo(
    () => (isPracticeMode ? suggestOctave(recordedEvents, currentKeyMap, transposeBase, octaveShift, fingeringOptions) : null),
    [isPracticeMode, recordedEvents, currentKeyMap, transposeBase, octaveShift, fingeringOptions],
  );

  // Playback clear helper
  const clearPlaybackVisuals = useCallback(() => { setPlaybackKeys(new Set()); setPlaybackNotes(new Set()); setGuideKeys(EMPTY_GUIDE); setGuideNotes(EMPTY_GUIDE); setGuideInstruction(EMPTY_INSTRUCTION); }, []);

  // Practice progress and scoring
  const { progress, trackNote, saveResult, setGoalMinutes } = useProgress();
  const handlePracticeFinish = (summary: PracticeSummary) => {
    const key = activeLesson && resultKey(activeLesson.lesson.id, activeLesson.hand);
    const previous = key ? progress.lessons[key] : undefined;
    if (key) saveResult(key, { stars: summary.stars, accuracy: summary.accuracy, bestCombo: summary.tally.bestCombo });
    setPracticeResult({
      ...summary,
      title: activeLesson?.lesson.title[language] ?? '',
      isNewBest: previous !== undefined && (summary.stars > previous.stars || summary.accuracy > previous.accuracy),
    });
  };
  const { tally, handlePracticeEvent } = usePracticeScore({ events: recordedEvents, isWaitMode, playbackSpeed, onFinish: handlePracticeFinish });

  // Audio scheduler
  const {
    isPlayingBack, startPlayback, togglePlayback, pausePlayback, seekPlayback, changePlaybackSpeedAnchor,
    waitingRemaining, registerUserNote, skipWaitingNotes,
  } = useAudioScheduler({
    recordingRef, isPracticeMode, isWaitMode, playbackSpeed,
    keyAssignments,
    setPlaybackKeys, setPlaybackNotes, setTriggerNotes, setPlaybackTempTranspose,
    setGuideKeys, setGuideNotes, setGuideInstruction, setElapsedTime: (t: number) => recordingDispatch({ type: 'SET_ELAPSED', elapsed: t }), elapsedTime,
    onPracticeEvent: handlePracticeEvent,
  });
  const changePlaybackSpeed = useCallback((newSpeed: number) => {
    changePlaybackSpeedAnchor(newSpeed);
    setPlaybackSpeed(newSpeed);
  }, [changePlaybackSpeedAnchor]);
  /** The speed control belongs to practice mode, so a slower speed ends with it. */
  const setIsPracticeMode = useCallback((isOn: boolean) => {
    setPracticeFlag(isOn);
    if (!isOn) changePlaybackSpeed(1);
  }, [changePlaybackSpeed]);
  const handleUserNote = useCallback((note: string) => {
    trackNote();
    return registerUserNote(note);
  }, [trackNote, registerUserNote]);
  const [wrongCode, setWrongCode] = useState<string | null>(null);
  useEffect(() => {
    if (wrongCode === null) return;
    const timer = window.setTimeout(() => setWrongCode(null), WRONG_FLASH_MS);
    return () => window.clearTimeout(timer);
  }, [wrongCode]);
  const togglePracticePlayback = () => {
    if (sessionRef.current.active) return;
    if (isPracticeMode && (isPlanning || fingeringFailed) && !isPlayingBack) return;
    cancelStart();
    togglePlayback();
  };
  useEffect(() => {
    // A new mapping needs a new plan; stop teaching before using stale keys.
    if (isPracticeMode && isPlanning && isPlayingBack) pausePlayback();
  }, [isPracticeMode, isPlanning, isPlayingBack, pausePlayback]);

  const capturePerformanceEvent = useCallback((event: Omit<RecordedEvent, 'time'>) => {
    if (event.type === 'on' && mainView === 'arrange' && autoCapture && !sessionRef.current.active && !isPlayingBack) {
      const end = recordingRef.current.reduce((latest, evt) => Math.max(latest, evt.time), 0);
      startAppendRecording(end, clearPlaybackVisuals, pausePlayback, autoCaptureMode);
    }
    captureEvent(event);
  }, [mainView, autoCapture, autoCaptureMode, isPlayingBack, sessionRef, recordingRef, startAppendRecording, clearPlaybackVisuals, pausePlayback, captureEvent]);

  const changeView = useCallback((view: MainView) => {
    if (mainView === 'arrange' && sessionRef.current.active) stopRecording();
    if (view === 'arrange' || view === 'learn') {
      if (isPlayingBack) pausePlayback();
      setIsPracticeMode(false);
    }
    setMainView(view);
  }, [mainView, sessionRef, stopRecording, pausePlayback, isPlayingBack, setIsPracticeMode]);

  // MIDI device hook
  const { isSustainPedalDown, midiStatus, midiInputCount, requestMidiAccess } = useMidiDevice({
    currentInstrument, onPerformanceEvent: capturePerformanceEvent,
    setTriggerNotes, setActiveMidiNotes,
    onUserNote: handleUserNote,
  });

  // Saved recordings and imports (IndexedDB)
  const {
    takes, currentTakeId, isStorageAvailable, saveImport, saveEdits, openTake, deleteTake, closeTake,
  } = useTakeHistory({
    isRecording, recordingStartTime, recordingRef, readRecordingTime,
    hasEvents: recordedEvents.length > 0,
    loadEvents: events => loadMidiEvents(events, pausePlayback),
  });
  // Every take is saved as it is made, so replacing one only needs a warning
  // when the browser refused to store it. An unedited lesson is never lost.
  const lessonEventsRef = useRef<RecordedEvent[]>([]);
  const confirmDiscardUnsavedTake = useCallback(() => (
    isStorageAvailable !== false || recordedEvents.length === 0
    || isSamePiece(recordedEvents, lessonEventsRef.current) || window.confirm(t.takes.confirmDiscard)
  ), [isStorageAvailable, recordedEvents, t.takes.confirmDiscard]);

  // Lessons load like an imported file, but are never saved as one.
  const loadLesson = useCallback(({ events }: ActiveLesson) => {
    if (isRecording) {
      setToast({ message: t.errors.lessonDuringRecording, variant: 'warning' });
      return false;
    }
    if (!confirmDiscardUnsavedTake()) return false;
    setPracticeResult(null);
    lessonEventsRef.current = events;
    loadMidiEvents(events, pausePlayback);
    closeTake();
    setMainView('keyboard');
    return true;
  }, [isRecording, setToast, t.errors.lessonDuringRecording, confirmDiscardUnsavedTake, loadMidiEvents, pausePlayback, closeTake]);
  const { activeLesson, loadedLesson, startLesson, restart, cancelStart } = useLessonPlayer({
    recordedEvents, readPiece: () => recordingRef.current, loadLesson, isPracticeMode, setIsPracticeMode,
    isPreparing: isPlanning || fingeringFailed, isLoadingSounds: isLoading, startPlayback,
    isPieceView: mainView !== 'learn' && mainView !== 'arrange',
  });
  useLessonSettings(loadedLesson);
  const restartPiece = (mode: LessonMode) => {
    setPracticeResult(null);
    pausePlayback();
    restart(mode);
  };
  const exitPractice = () => {
    pausePlayback();
    setIsPracticeMode(false);
    if (activeLesson) {
      loadMidiEvents([], pausePlayback);
      changeView('learn');
    }
  };
  const lessonIndex = activeLesson ? LESSON_IDS.indexOf(activeLesson.lesson.id) : -1;
  const followingLessonId = lessonIndex >= 0 ? LESSON_IDS[lessonIndex + 1] : undefined;

  // Computed visual notes
  const userActiveNotes = useMemo(() => {
    const notes: string[] = [];
    activeKeys.forEach((code: string) => { const baseNote = currentKeyMap[code]; if (baseNote) { notes.push(getTransposedNote(baseNote, transposeBase + (octaveShift * 12) + getEffectiveTranspose(code))); } });
    activeMouseNotes.forEach((n: string) => notes.push(n));
    activeMidiNotes.forEach((n: string) => notes.push(n));
    return notes;
  }, [activeKeys, activeMouseNotes, activeMidiNotes, transposeBase, octaveShift, currentKeyMap, getEffectiveTranspose]);

  const pianoVisualNotes = useMemo(() => { const s = new Set(userActiveNotes); if (!isPracticeMode) playbackNotes.forEach(n => s.add(n)); return s; }, [isPracticeMode, userActiveNotes, playbackNotes]);

  // ─── NOTE ACTIONS ────────────────────────────────────────────
  const activeKeyParamsRef = useRef<Map<string, { note: string; transpose: number }>>(new Map());
  const activeMouseNotesRef = useRef<Set<string>>(new Set());

  const playNoteByCode = useCallback((code: string) => {
    if (['Escape', 'Coffee'].includes(code) || code.startsWith('F')) handleFunctionKey(code);
    const note = currentKeyMap[code];
    if (note) {
      if (activeKeyParamsRef.current.has(code)) return;
      const effectiveTranspose = getEffectiveTranspose(code);
      const totalTranspose = synthStateRef.current.transposeBase + (synthStateRef.current.octaveShift * 12) + effectiveTranspose;
      const vel = Math.min(127, Math.max(0, keyVelocity));
      const finalNote = getTransposedNote(note, totalTranspose);
      activeKeyParamsRef.current.set(code, { note, transpose: totalTranspose });
      capturePerformanceEvent({
        type: 'on', note, code, transpose: totalTranspose, instrumentId: currentInstrument, velocity: vel,
        ...(effectiveTranspose === 1 || effectiveTranspose === -1 ? { modifier: effectiveTranspose } : {}),
      });
      if (audioEngine.isLoaded) {
        audioEngine.playNote(note, totalTranspose, vel);
      } else {
        // First interaction: unlock the engine, then sound the note if still held.
        void ensureAudioStarted().then(isReady => {
          if (isReady && activeKeyParamsRef.current.has(code)) {
            audioEngine.playNote(note, totalTranspose, vel);
          }
        });
      }
      setTriggerNotes(prev => [...prev, { note: finalNote, time: Date.now(), type: 'user' }]);
      if (handleUserNote(finalNote) === 'miss') setWrongCode(code);
    }
    setActiveKeys(prev => { const n = new Set(prev); n.add(code); return n; });
  }, [capturePerformanceEvent, currentInstrument, keyVelocity, currentKeyMap, getEffectiveTranspose, ensureAudioStarted, synthStateRef, setActiveKeys, setTriggerNotes, handleUserNote]);

  const stopNoteByCode = useCallback((code: string) => {
    const activeParams = activeKeyParamsRef.current.get(code);
    if (activeParams) {
      audioEngine.stopNote(activeParams.note, activeParams.transpose);
      activeKeyParamsRef.current.delete(code);
      capturePerformanceEvent({ type: 'off', note: activeParams.note, code, transpose: activeParams.transpose, instrumentId: currentInstrument });
    }
    setActiveKeys(prev => { const n = new Set(prev); n.delete(code); return n; });
  }, [capturePerformanceEvent, currentInstrument, setActiveKeys]);

  const playNoteByName = useCallback((noteName: string) => {
    if (activeMouseNotesRef.current.has(noteName)) return;
    activeMouseNotesRef.current.add(noteName);
    const velocity = Math.min(127, Math.max(0, keyVelocity));
    capturePerformanceEvent({ type: 'on', note: noteName, code: `Piano:${noteName}`, transpose: 0, instrumentId: currentInstrument, velocity });
    if (audioEngine.isLoaded) {
      audioEngine.playNote(noteName, 0, velocity);
    } else {
      // First interaction: unlock the engine, then sound the note if still held.
      void ensureAudioStarted().then(isReady => {
        if (isReady && activeMouseNotesRef.current.has(noteName)) {
          audioEngine.playNote(noteName, 0, velocity);
        }
      });
    }
    setTriggerNotes(prev => [...prev, { note: noteName, time: Date.now(), type: 'user' }]);
    handleUserNote(noteName);
    setActiveMouseNotes(new Set(activeMouseNotesRef.current));
  }, [capturePerformanceEvent, currentInstrument, ensureAudioStarted, keyVelocity, setTriggerNotes, handleUserNote]);

  const stopNoteByName = useCallback((noteName: string) => {
    if (!activeMouseNotesRef.current.has(noteName)) return;
    activeMouseNotesRef.current.delete(noteName);
    audioEngine.stopNote(noteName, 0);
    setActiveMouseNotes(new Set(activeMouseNotesRef.current));
    capturePerformanceEvent({
        type: 'off',
        note: noteName,
        code: `Piano:${noteName}`,
        transpose: 0,
        instrumentId: currentInstrument,
    });
  }, [capturePerformanceEvent, currentInstrument]);

  // Function key handler
  const handleFunctionKey = (code: string) => {
    const actions: Record<string, () => void> = {
      'Escape': cycleSustain,
      'F1': () => setOctaveShift(o => Math.max(-3, o - 1)),
      'F2': () => setOctaveShift(o => Math.min(3, o + 1)),
      'F3': () => setTransposeBase(t => t - 1),
      'F4': () => setTransposeBase(t => t + 1),
      'F5': () => setKeyVelocity(Math.max(0, keyVelocity - 10)),
      'F6': () => setKeyVelocity(Math.min(127, keyVelocity + 10)),
      'F7': () => setIsMetronomeOn(prev => !prev),
      'F8': () => changeView(mainView === 'stave' ? 'keyboard' : 'stave'),
      'F9': togglePracticePlayback,
      'F10': () => toggleRecording(),
      'F11': () => stopAndReset(),
      'F12': () => { setTransposeBase(0); setOctaveShift(0); audioEngine.stopAllNotes(); },
      'Coffee': () => window.open('https://paypal.me/angushushu', '_blank', 'noopener,noreferrer')
    };
    if ((isRecording || isPlayingBack) && ['F1', 'F2', 'F3', 'F4'].includes(code)) return;
    if (actions[code]) actions[code]();
  };

  // Recording actions
  const stopAndReset = useCallback(() => {
    cancelStart();
    recordingStopAndReset(pausePlayback);
  }, [cancelStart, recordingStopAndReset, pausePlayback]);

  const toggleRecording = useCallback(() => {
    if (mainView === 'arrange' && !sessionRef.current.active) {
      startAppendRecording(recordingRef.current.reduce((end, event) => Math.max(end, event.time), 0), clearPlaybackVisuals, pausePlayback, autoCapture ? autoCaptureMode : 'continuous');
      return;
    }
    if (!isRecording && !confirmDiscardUnsavedTake()) return;
    recordingToggle(clearPlaybackVisuals, pausePlayback);
  }, [mainView, autoCapture, autoCaptureMode, sessionRef, startAppendRecording, recordingRef, isRecording, confirmDiscardUnsavedTake, recordingToggle, clearPlaybackVisuals, pausePlayback]);

  // Stable refs for event listeners
  const playNoteByCodeRef = useRef(playNoteByCode);
  const stopNoteByCodeRef = useRef(stopNoteByCode);
  const handleKeyDownRef = useRef(handleKeyDown);
  const handleKeyUpRef = useRef(handleKeyUp);
  const stopNoteByNameRef = useRef(stopNoteByName);
  const currentKeyMapRef = useRef(currentKeyMap);
  const playbackShortcutRef = useRef({ mainView, toggle: togglePracticePlayback });
  useEffect(() => { playNoteByCodeRef.current = playNoteByCode; }, [playNoteByCode]);
  useEffect(() => { stopNoteByCodeRef.current = stopNoteByCode; }, [stopNoteByCode]);
  useEffect(() => { handleKeyDownRef.current = handleKeyDown; }, [handleKeyDown]);
  useEffect(() => { handleKeyUpRef.current = handleKeyUp; }, [handleKeyUp]);
  useEffect(() => { stopNoteByNameRef.current = stopNoteByName; }, [stopNoteByName]);
  useEffect(() => { currentKeyMapRef.current = currentKeyMap; }, [currentKeyMap]);
  useEffect(() => { playbackShortcutRef.current = { mainView, toggle: togglePracticePlayback }; }, [mainView, togglePracticePlayback]);

  useEffect(() => {
    if (!isPortraitMobile) return;
    [...activeKeyParamsRef.current.keys()].forEach(code => stopNoteByCodeRef.current(code));
    [...activeMouseNotesRef.current].forEach(note => stopNoteByNameRef.current(note));
    audioEngine.stopAllNotes();
    audioEngine.overrideSustain(false);
    resetKeyboardState();
    setActiveMouseNotes(new Set());
    setActiveMidiNotes(new Set());
  }, [isPortraitMobile, resetKeyboardState]);

  // Browsers keep audio suspended until a user gesture, so unlock on the first
  // one regardless of where it lands (a key, a toolbar button, the metronome).
  useEffect(() => {
    const unlockAudio = () => { void ensureAudioStarted(); };
    const options = { capture: true, once: true } as const;
    window.addEventListener('pointerdown', unlockAudio, options);
    window.addEventListener('keydown', unlockAudio, options);
    return () => {
      window.removeEventListener('pointerdown', unlockAudio, { capture: true });
      window.removeEventListener('keydown', unlockAudio, { capture: true });
    };
  }, [ensureAudioStarted]);

  // Browsers leave focus on whatever was clicked (a toolbar button, a select,
  // the volume slider), and keys aimed at a focused control are not played.
  // Remember the last click so a key press can hand focus back to the page.
  const lastPointerTargetRef = useRef<Element | null>(null);
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      lastPointerTargetRef.current = e.target instanceof Element ? e.target : null;
    };
    window.addEventListener('pointerdown', onPointerDown, true);
    return () => window.removeEventListener('pointerdown', onPointerDown, true);
  }, []);

  // Window event listeners (registered once)
  useEffect(() => {
    // True for a non-text control the pointer focused. A control reached with
    // the keyboard keeps its own keys (Enter, Space, arrows).
    const isClickFocusedControl = (target: EventTarget | null): target is HTMLElement => {
      const clicked = lastPointerTargetRef.current;
      return target instanceof HTMLElement && !isTextEntryTarget(target) && clicked !== null && target.contains(clicked);
    };
    const onKeyD = (e: KeyboardEvent) => {
      if (e.code === 'Space' && playbackShortcutRef.current.mainView === 'arrange') {
        // Focused controls and virtual piano keys own Space. Only the page,
        // piano-roll grid and ruler use it as a transport shortcut.
        if (e.defaultPrevented || e.isComposing || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey
          || isInteractiveTarget(e.target)
          || (e.target instanceof HTMLElement && e.target.closest('[role="dialog"], a[href]'))) return;
        e.preventDefault();
        if (!e.repeat) playbackShortcutRef.current.toggle();
        return;
      }
      if (isInteractiveTarget(e.target)) {
        // Escape belongs to the open panel (it closes it), not to sustain.
        if (e.key === 'Escape' || !isClickFocusedControl(e.target)) return;
        e.target.blur();
      }
      // Block defaults on auto-repeat too: a held Tab would otherwise walk focus
      // onto a toolbar button, after which every key is ignored as interactive.
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'ControlLeft' || e.code === 'ControlRight') e.preventDefault();
      else if (currentKeyMapRef.current[e.code] || e.code.startsWith('F') || ['Tab', 'Quote', 'Slash', 'Space'].includes(e.code)) e.preventDefault();
      if (e.repeat) return;
      handleKeyDownRef.current(e as globalThis.KeyboardEvent);
      playNoteByCodeRef.current(e.code);
    };
    const onKeyU = (e: KeyboardEvent) => {
      const wasPlaying = activeKeyParamsRef.current.has(e.code) || activeKeysRef.current.has(e.code);
      if (e.code === 'Space' && playbackShortcutRef.current.mainView === 'arrange' && !wasPlaying) return;
      if (isInteractiveTarget(e.target) && !wasPlaying) return;
      handleKeyUpRef.current(e as globalThis.KeyboardEvent);
      stopNoteByCodeRef.current(e.code);
    };
    const handleBlur = () => {
      [...activeKeyParamsRef.current.keys()].forEach(code => stopNoteByCodeRef.current(code));
      [...activeMouseNotesRef.current].forEach(note => stopNoteByNameRef.current(note));
      audioEngine.stopAllNotes();
      audioEngine.overrideSustain(false);
      activeKeyParamsRef.current.clear();
      activeMouseNotesRef.current.clear();
      resetKeyboardState();
      setActiveMouseNotes(new Set());
      setActiveMidiNotes(new Set());
    };
    window.addEventListener('keydown', onKeyD); window.addEventListener('keyup', onKeyU); window.addEventListener('blur', handleBlur);
    return () => { window.removeEventListener('keydown', onKeyD); window.removeEventListener('keyup', onKeyU); window.removeEventListener('blur', handleBlur); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeKeysRef, resetKeyboardState]);

  // MIDI file handlers
  const handleExportMidi = useCallback(() => {
    if (recordedEvents.length === 0) return;
    let blob: Blob;
    try { blob = generateMidiFile(recordedEvents, bpm); }
    catch { setToast({ message: t.errors.midiExportFailed, variant: 'error' }); return; }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `KeyPiano_${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.mid`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    // Revoking in the same tick can cancel the download before it starts.
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }, [recordedEvents, bpm, setToast, t.errors.midiExportFailed]);

  const editArrangement = useCallback((events: RecordedEvent[]) => {
    if (sessionRef.current.active || isPlayingBack) return;
    loadMidiEvents(events, pausePlayback);
    recordingDispatch({ type: 'SET_ELAPSED', elapsed: Math.min(elapsedTime, events.reduce((end, event) => Math.max(end, event.time), 0)) });
    void saveEdits(events);
  }, [sessionRef, isPlayingBack, elapsedTime, loadMidiEvents, pausePlayback, recordingDispatch, saveEdits]);

  const showImport = useCallback((events: RecordedEvent[], name: string) => {
    loadMidiEvents(events, pausePlayback);
    void saveImport(events, name);
    // The lesson list does not show the piece, so go where it can be played.
    if (mainView === 'learn') { setMainView('keyboard'); setIsPracticeMode(true); }
  }, [loadMidiEvents, pausePlayback, saveImport, mainView, setIsPracticeMode]);

  const { job: transcriptionJob, start: startTranscription, cancel: cancelTranscription } = useAudioTranscription({
    onDone: (events, name) => {
      if (events.length === 0) {
        setToast({ message: t.errors.audioNoNotes, variant: 'warning' });
        return;
      }
      // Never interrupt a recording that was started in the meantime.
      if (isRecording) {
        void saveImport(events, name).then(saved => setToast(saved
          ? { message: t.transcription.savedForLater, variant: 'info' }
          : { message: t.errors.transcriptionFailed, variant: 'error' }));
        return;
      }
      if (!confirmDiscardUnsavedTake()) return;
      showImport(events, name);
      setToast({ message: t.transcription.done.replace('{count}', String(events.length / 2)), variant: 'info' });
    },
    onError: error => {
      const message = error instanceof AudioTooLongError ? t.errors.audioTooLong.replace('{minutes}', String(MAX_AUDIO_MINUTES))
        : error instanceof AudioUnreadableError ? t.errors.audioUnreadable : t.errors.transcriptionFailed;
      setToast({ message, variant: 'error' });
    },
  });

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    if (isRecording) {
      setToast({ message: t.errors.importDuringRecording, variant: 'warning' });
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    if (isAudioFile(file)) {
      setToast(null);
      void startTranscription(file);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    if (!confirmDiscardUnsavedTake()) {
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    const isNbs = /\.nbs$/i.test(file.name);
    try {
      const buffer = await file.arrayBuffer();
      const { events, skippedDrums } = isNbs ? parseNbsFile(buffer) : { events: parseMidiFile(buffer), skippedDrums: 0 };
      showImport(events, file.name);
      if (skippedDrums > 0) setToast({ message: t.nbsDrumsSkipped.replace('{count}', String(skippedDrums)), variant: 'info' });
    } catch (error) {
      const nbsMessage = error instanceof NbsEmptyError ? t.errors.nbsNoNotes : t.errors.nbsParseFailed;
      setToast({ message: isNbs ? nbsMessage : t.errors.midiParseFailed, variant: 'error' });
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, [isRecording, confirmDiscardUnsavedTake, startTranscription, showImport, setToast, t.errors, t.nbsDrumsSkipped]);

  // ─── RENDER ──────────────────────────────────────────────────
  if (isPortraitMobile) {
    return (
      <div className={`h-screen w-screen ${theme.appBg}`}>
        <LandscapePrompt title={t.landscape.title} message={t.landscape.message} />
      </div>
    );
  }

  return (
    <div className={`${theme.appBg} h-screen w-screen ${theme.toolbarText} flex flex-col overflow-hidden font-sans select-none relative`}>
      <input type="file" ref={fileInputRef} accept={`.mid,.midi,.nbs,${AUDIO_ACCEPT}`} onChange={handleFileChange} className="hidden" />
      {toast && <Toast message={toast.message} variant={toast.variant} dismissLabel={t.dismiss} onDismiss={() => setToast(null)} />}

      {isZenMode && (
        <button onClick={() => setIsZenMode(false)} className="kp-ctl !h-10 !min-w-10 absolute top-4 right-4 z-50" title={t.exitZenMode} aria-label={t.exitZenMode}>
          <Minimize className="w-5 h-5" />
        </button>
      )}

      {!isZenMode && (
        <Toolbar
          isToolbarOpen={isToolbarOpen} setIsToolbarOpen={setIsToolbarOpen}
          isRecording={isRecording} isPlayingBack={isPlayingBack}
          recordedEvents={recordedEvents} elapsedTime={elapsedTime}
          toggleRecording={toggleRecording} togglePlayback={togglePracticePlayback}
          isPracticePreparing={isPracticeMode && (isPlanning || fingeringFailed)}
          practicePreparationLabel={fingeringFailed ? t.fingering.failed : t.fingering.planning}
          stopAndReset={stopAndReset} isPracticeMode={isPracticeMode} setIsPracticeMode={setIsPracticeMode}
          showTakes={showTakes} setShowTakes={setShowTakes} takesButtonRef={takesButtonRef}
          mainView={mainView} setMainView={changeView} showPiano={showPiano} setShowPiano={setShowPiano}
          isSustainPedalDown={isSustainPedalDown}
          onImportMidi={() => fileInputRef.current?.click()} onExportMidi={handleExportMidi}
          setShowInfo={setShowInfo} setShowSettings={setShowSettings} showSettings={showSettings}
          settingsButtonRef={settingsButtonRef} infoButtonRef={infoButtonRef}
        />
      )}

      <SettingsPanel
        show={showSettings}
        onClose={closeSettings}
        panelRef={settingsRef}
        keymapId={keymapId}
        setKeymapId={setKeymapId}
        settingsButtonRef={settingsButtonRef}
        midiStatus={midiStatus}
        midiInputCount={midiInputCount}
        requestMidiAccess={requestMidiAccess}
        isSampleSourceLocked={isRecording || isPlayingBack}
        useNumpadHints={useNumpadHints}
        setUseNumpadHints={setUseNumpadHints}
      />

      <TakesPanel
        show={showTakes}
        onClose={closeTakes}
        toggleButtonRef={takesButtonRef}
        takes={takes}
        currentTakeId={currentTakeId}
        isStorageAvailable={isStorageAvailable}
        isLocked={isRecording}
        onOpen={id => { if (confirmDiscardUnsavedTake()) void openTake(id); }}
        onDelete={id => { void deleteTake(id); }}
      />

      {(isPracticeMode || activeLesson) && mainView !== 'learn' && mainView !== 'arrange' && (
        <PracticeHud
          activeLesson={activeLesson} isPracticeMode={isPracticeMode} tally={tally} waitingRemaining={waitingRemaining}
          onSkip={skipWaitingNotes} onRestart={restartPiece} onExit={exitPractice} isCornerTaken={isZenMode}
          isEmpty={recordedEvents.length === 0} onLessons={() => changeView('learn')} onImportMidi={() => fileInputRef.current?.click()}
          playbackSpeed={playbackSpeed} onSpeedChange={changePlaybackSpeed} isWaitMode={isWaitMode} onWaitModeChange={setIsWaitMode}
        />
      )}
      {isPracticeMode && hasImportedNotes && (
        <FingeringCoach plan={fingeringPlan} instruction={guideInstruction} isPlanning={isPlanning} failed={fingeringFailed} isWaitMode={isWaitMode} />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative min-h-0">
        {transcriptionJob && <TranscriptionStatus job={transcriptionJob} onCancel={cancelTranscription} />}
        {octaveAdvice && !isPlayingBack && !isRecording && (
          <div role="status" aria-live="polite" className="kp-sheet kp-sheet--note absolute top-3 left-1/2 -translate-x-1/2 z-30">
            <span>
              {t.practiceRange.message
                .replace('{count}', String(octaveAdvice.unreachableNow))
                .replace('{octave}', formatOctave(octaveAdvice.octave))
                .replace('{after}', String(octaveAdvice.unreachableThen))}
            </span>
            <button type="button" onMouseDown={preventMouseFocus} onClick={() => setOctaveShift(octaveAdvice.octave)} className="kp-ctl kp-ctl--main px-3 whitespace-nowrap">
              {t.practiceRange.apply}
            </button>
          </div>
        )}
        {mainView === 'stave' && <div className="kp-screen flex-1 min-h-0"><StaveVisualizer triggerNotes={triggerNotes} theme={theme} /></div>}
        {mainView === 'learn' && (
          <LearnView progress={progress} onGoalChange={setGoalMinutes} onClose={() => changeView('keyboard')} onStart={startLesson} onImportMidi={() => fileInputRef.current?.click()} />
        )}
        {mainView === 'keyboard' && (
          <ComputerKeyboard
            keyMap={currentKeyMap} offset={transposeBase + octaveShift * 12}
            activeKeys={activeKeys} playbackKeys={playbackKeys}
            tempTranspose={tempTranspose} playbackTempTranspose={isPlayingBack ? playbackTempTranspose : 0}
            isPracticeMode={isPracticeMode} guideKeys={guideKeys} fingers={guideInstruction.fingers} wrongCode={wrongCode}
            onKeyDown={playNoteByCode} onKeyUp={stopNoteByCode}
          />
        )}
        {mainView === 'waterfall' && (
          <div className="kp-screen kp-screen--piano flex-1 min-h-0">
            <WaterfallVisualizer recording={recordedEvents} currentTimeMs={elapsedTime} playbackSpeed={playbackSpeed} theme={theme} />
          </div>
        )}
        {mainView === 'arrange' && (
          <PianoRoll events={isRecording ? recordingRef.current : recordedEvents} currentTime={elapsedTime} bpm={bpm}
            isRecording={isRecording} isRecordingPaused={isRecordingPaused} isPlaying={isPlayingBack}
            autoCapture={autoCapture} autoCaptureMode={autoCaptureMode} onAutoCapture={setAutoCapture} onAutoCaptureMode={setAutoCaptureMode}
            onSeek={time => { if (!sessionRef.current.active) seekPlayback(time); }}
            onChange={editArrangement} onStopRecording={stopRecording} onExport={handleExportMidi} />
        )}
      </div>

      {!isZenMode && <StatusBar pianoHeight={pianoHeight} setPianoHeight={setPianoHeight} showPiano={showPiano} isRecording={isRecording} isPlayingBack={isPlayingBack} />}

      {!isZenMode && showPiano && (
        <div className="flex flex-col z-20 shrink-0" style={{ height: `${pianoHeight}px` }}>
          <PianoKeyboard activeNotes={pianoVisualNotes} guideNotes={isPracticeMode ? guideNotes : EMPTY_GUIDE} onPlayNote={playNoteByName} onStopNote={stopNoteByName} ariaLabel={t.pianoKeyboard} />
        </div>
      )}

      {practiceResult && (
        <ResultCard
          result={practiceResult} hasNextLesson={followingLessonId !== undefined}
          onNext={() => { if (followingLessonId) startLesson(followingLessonId, 'both', 'practice'); }}
          onAgain={() => restartPiece('practice')}
          onAgainWithWait={isWaiting => { setIsWaitMode(isWaiting); if (!isWaiting) changePlaybackSpeed(1); restartPiece('practice'); }}
          onLessons={() => { setPracticeResult(null); changeView('learn'); }}
          onClose={() => setPracticeResult(null)}
        />
      )}

      <InfoModal show={showInfo} onClose={closeInfo} returnFocusRef={infoButtonRef} />

      {isLoading && (
        <div
          role="status"
          aria-live="polite"
          className="kp-sheet kp-sheet--note absolute bottom-5 right-5 z-50 pointer-events-none"
        >
          <Loader2 className="w-4 h-4 text-[color:var(--kp-played)] animate-spin" />
          <span>{t.loading}</span>
        </div>
      )}
    </div>
  );
};

// ─── Root App (provides contexts) ───────────────────────────────

const App: React.FC = () => {
  return (
    <SettingsProvider>
      <SynthProvider>
        <MetronomeProvider>
          <AppInner />
        </MetronomeProvider>
      </SynthProvider>
    </SettingsProvider>
  );
};

export default App;
