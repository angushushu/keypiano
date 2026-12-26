import React from 'react';
import { BookOpen, FileUp, Gauge, GraduationCap, Headphones, Hourglass, RotateCcw, SkipForward, X } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import type { ActiveLesson, LessonMode } from '../hooks/useLessonPlayer';
import type { PracticeTally } from '../services/practiceScore';
import { preventMouseFocus } from './Toolbar';

const PLAYBACK_SPEEDS = [0.25, 0.5, 0.75, 1.0, 1.25, 1.5];

interface PracticeHudProps {
  activeLesson: ActiveLesson | null;
  isPracticeMode: boolean;
  tally: PracticeTally | null;
  /** Notes still to press while wait mode holds the piece, or null. */
  waitingRemaining: number | null;
  onSkip: () => void;
  onRestart: (mode: LessonMode) => void;
  onExit: () => void;
  /** Nothing is loaded yet, so there is nothing to practise. */
  isEmpty: boolean;
  onLessons: () => void;
  onImportMidi: () => void;
  playbackSpeed: number;
  onSpeedChange: (speed: number) => void;
  isWaitMode: boolean;
  onWaitModeChange: (isOn: boolean) => void;
  /** Zen mode puts its own button in this corner. */
  isCornerTaken: boolean;
}

/** One line above the instrument: what is being practised, how, and how it is going. Only there while practising. */
const PracticeHud: React.FC<PracticeHudProps> = ({
  activeLesson, isPracticeMode, tally, waitingRemaining, onSkip, onRestart, onExit, isCornerTaken,
  isEmpty, onLessons, onImportMidi, playbackSpeed, onSpeedChange, isWaitMode, onWaitModeChange,
}) => {
  const { theme, t, language } = useSettings();
  const buttonClass = 'kp-ctl !h-7 text-xs whitespace-nowrap';
  const played = tally ? tally.hits + tally.mistakes : 0;
  const progress = tally?.expected ? tally.hits / tally.expected : 0;

  return (
    <div className={`shrink-0 flex flex-wrap items-center gap-x-4 gap-y-1 kp-bar pl-[var(--kp-margin)] ${isCornerTaken ? 'pr-16' : 'pr-[var(--kp-margin)]'} py-1 min-h-10 text-xs ${theme.toolbarText}`}>
      <div className="flex items-baseline gap-2 min-w-0">
        <strong className="text-sm truncate">{activeLesson ? activeLesson.lesson.title[language] : t.practiceMode}</strong>
        {activeLesson?.lesson.left && <span className={`whitespace-nowrap ${theme.mutedText}`}>{t.learn.hands[activeLesson.hand]}</span>}
      </div>

      {isPracticeMode && tally && (
        <div className="flex items-center gap-4 tabular-nums whitespace-nowrap">
          <span className="hidden lg:flex items-center gap-2" title={t.practice.progress}>
            <span className="kp-slot w-36">
              <span className="block h-full rounded-full bg-[color:var(--kp-guide)]" style={{ width: `${progress * 100}%` }} />
            </span>
            {tally.hits}/{tally.expected}
          </span>
          <span className="w-12" title={t.practice.accuracy}>{played ? `${Math.round((tally.hits / played) * 100)}%` : '–'}</span>
          <span key={tally.mistakes} className={`w-12 ${tally.combo >= 10 ? `font-bold ${theme.accentText}` : ''}`} title={t.practice.combo}>×{tally.combo}</span>
        </div>
      )}
      {isEmpty && <span className={theme.mutedText}>{t.practice.empty}</span>}
      <div role="status" aria-live="polite" className="flex-1 min-w-0 truncate text-right">
        {waitingRemaining !== null && t.waitMode.waiting.replace('{count}', String(waitingRemaining))}
      </div>

      <div className="kp-row shrink-0">
        {waitingRemaining !== null && (
          <button type="button" onMouseDown={preventMouseFocus} onClick={onSkip} className={buttonClass}>
            <SkipForward className="w-3.5 h-3.5" />{t.waitMode.skip}
          </button>
        )}
        {isPracticeMode && (
          <>
            <button type="button" onMouseDown={preventMouseFocus} onClick={() => onWaitModeChange(!isWaitMode)} className={buttonClass} title={t.waitMode.toggle} aria-pressed={isWaitMode}>
              <Hourglass className="w-3.5 h-3.5" />{t.waitMode.label}
            </button>
            <label className="flex items-center gap-1 mx-1" title={t.speed}>
              <Gauge className={`w-3.5 h-3.5 ${theme.mutedText}`} />
              <select value={playbackSpeed} aria-label={t.speed} onChange={event => onSpeedChange(Number(event.target.value))} className="kp-field !h-7 text-xs">
                {PLAYBACK_SPEEDS.map(speed => <option key={speed} value={speed}>{speed}×</option>)}
              </select>
            </label>
            <button type="button" onClick={onLessons} className={buttonClass}><BookOpen className="w-3.5 h-3.5" />{t.views.learn}</button>
          </>
        )}
        {isEmpty && <button type="button" onClick={onImportMidi} className={buttonClass}><FileUp className="w-3.5 h-3.5" />{t.importMidi}</button>}
        {activeLesson && (
          <button type="button" onMouseDown={preventMouseFocus} onClick={() => onRestart(isPracticeMode ? 'listen' : 'practice')} className={buttonClass}>
            {isPracticeMode ? <Headphones className="w-3.5 h-3.5" /> : <GraduationCap className="w-3.5 h-3.5" />}
            {isPracticeMode ? t.learn.listen : t.learn.start}
          </button>
        )}
        {!isEmpty && (
          <button type="button" onMouseDown={preventMouseFocus} onClick={() => onRestart(isPracticeMode ? 'practice' : 'listen')} className={buttonClass} title={t.practice.restart} aria-label={t.practice.restart}>
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
        <button type="button" onMouseDown={preventMouseFocus} onClick={onExit} className={buttonClass} title={t.practice.exit} aria-label={t.practice.exit}>
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default PracticeHud;
