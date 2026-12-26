import React, { useRef } from 'react';
import { X } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import { useDialogFocus } from '../hooks/useDialogFocus';
import type { PracticeSummary } from '../hooks/usePracticeScore';
import { MAX_STARS } from '../services/progress';
import Stars from './Stars';

export interface PracticeResult extends PracticeSummary {
  /** The lesson's name; empty for the player's own piece. */
  title: string;
  isNewBest: boolean;
}

interface ResultCardProps {
  result: PracticeResult;
  hasNextLesson: boolean;
  onNext: () => void;
  onAgain: () => void;
  /** Runs the piece again, either waiting for the player or at its own pace. */
  onAgainWithWait: (isWaiting: boolean) => void;
  onLessons: () => void;
  onClose: () => void;
}

/** Below this, repeating the piece helps more than moving on. */
const READY_FOR_NEXT = 0.8;

const ResultCard: React.FC<ResultCardProps> = ({ result, hasNextLesson, onNext, onAgain, onAgainWithWait, onLessons, onClose }) => {
  const { theme, t } = useSettings();
  const dialogRef = useRef<HTMLDivElement>(null);
  const primaryRef = useRef<HTMLButtonElement>(null);
  useDialogFocus(true, dialogRef, primaryRef, onClose);

  const { tally, accuracy, stars, usedWait } = result;
  const facts = [
    [t.practice.accuracy, `${Math.round(accuracy * 100)}%`],
    [t.practice.bestCombo, `×${tally.bestCombo}`],
    [t.practice.mistakes, String(tally.mistakes)],
    [t.practice.missed, String(Math.max(0, tally.expected - tally.hits))],
  ];
  const again = { label: t.practice.again, run: onAgain };
  const next = { label: t.practice.next, run: onNext };
  const withoutWaiting = { label: t.practice.withoutWaiting, run: () => onAgainWithWait(false) };
  const withWaiting = { label: t.practice.withWaiting, run: () => onAgainWithWait(true) };
  const isReady = accuracy >= READY_FOR_NEXT;
  const actions = [
    ...(isReady && hasNextLesson ? [next] : []),
    ...(isReady && usedWait ? [withoutWaiting] : []),
    ...(!isReady && !usedWait ? [withWaiting] : []),
    again,
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="result-title" tabIndex={-1} className="kp-sheet outline-none relative w-full max-w-md max-h-[calc(100vh-2rem)] overflow-y-auto">
        <button type="button" onClick={onClose} aria-label={t.close} className="kp-ctl absolute top-4 right-4"><X className="w-4 h-4" /></button>
        <div className="p-6 flex flex-col items-center gap-3 text-center">
          <Stars count={stars} className="w-10 h-10" isAnimated />
          <h2 id="result-title" className="text-2xl font-bold">{result.title || t.practice.finished}</h2>
          <p className={`text-sm ${theme.mutedText}`}>
            {result.isNewBest && <strong className={theme.accentText}>{t.practice.newBest} · </strong>}
            {stars < MAX_STARS ? t.practice.nextStar.replace('{goal}', t.learn.starGoals[stars]) : t.practice.allStars}
          </p>
        </div>
        <dl className="grid grid-cols-4 px-4 py-4 text-center">
          {facts.map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className={`text-xs ${theme.mutedText}`}>{label}</dt>
              <dd className="text-xl font-bold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-col gap-3 px-6 pb-5">
          {actions.map(({ label, run }, index) => (
            <button key={label} ref={index === 0 ? primaryRef : undefined} type="button" onClick={run} className={`kp-ctl kp-ctl--big ${index === 0 ? 'kp-ctl--main' : 'kp-ctl--outline'}`}>{label}</button>
          ))}
          <button type="button" onClick={onLessons} className={`h-9 text-xs hover:underline ${theme.mutedText}`}>{t.practice.allLessons}</button>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
