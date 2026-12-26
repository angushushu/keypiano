import React, { useMemo } from 'react';
import { ArrowLeft, FileUp, Headphones } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import type { LessonMode } from '../hooks/useLessonPlayer';
import { GOAL_CHOICES, nextLessonId, todayProgress, type Progress } from '../services/progress';
import { LESSONS, UNITS, findLesson, handsOf, resultKey, type Hand, type Lesson } from '../services/songbook';
import PracticeHeatmap from './PracticeHeatmap';
import Stars from './Stars';

interface LearnViewProps {
  progress: Progress;
  onGoalChange: (minutes: number) => void;
  onStart: (lessonId: string, hand: Hand, mode: LessonMode) => void;
  onImportMidi: () => void;
  onClose: () => void;
}

const LESSON_IDS = LESSONS.map(lesson => lesson.id);

const LessonRow: React.FC<{ lesson: Lesson; progress: Progress; isNext: boolean; onStart: LearnViewProps['onStart'] }> = ({ lesson, progress, isNext, onStart }) => {
  const { theme, t, language } = useSettings();
  const title = lesson.title[language];
  const starsOf = (hand: Hand) => progress.lessons[resultKey(lesson.id, hand)]?.stars ?? 0;
  const hands = handsOf(lesson);
  return (
    <li className={`flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2.5 border-t first:border-t-0 ${theme.toolbarBorder}`}>
      <div className="flex-1 min-w-[11rem]">
        <h4 className="text-[15px] font-bold leading-snug">{title}</h4>
        <p className={`text-xs ${theme.mutedText}`}>{lesson.focus[language]}</p>
      </div>
      <Stars count={starsOf('both')} />
      <div className="flex items-center gap-1.5 w-full sm:w-auto sm:min-w-[17rem] justify-end">
        <button type="button" onClick={() => onStart(lesson.id, 'both', 'listen')} className="kp-ctl" title={t.learn.listen} aria-label={`${t.learn.listen}: ${title}`}>
          <Headphones className="w-4 h-4" />
        </button>
        {hands.map(hand => {
          const isMain = isNext && (hand === 'both' || hands.length === 1);
          const label = hands.length === 1 ? t.learn.start : t.learn.hands[hand];
          return (
            <button
              key={hand} type="button" onClick={() => onStart(lesson.id, hand, 'practice')} aria-label={`${label}: ${title}`}
              className={`kp-ctl px-3 text-xs font-semibold whitespace-nowrap ${isMain ? 'kp-ctl--main' : 'kp-ctl--outline'}`}
            >
              {label}{hand !== 'both' && starsOf(hand) > 0 ? ' ✓' : ''}
            </button>
          );
        })}
      </div>
    </li>
  );
};

/** The practice home: today's goal and log on one side, the course on the other. */
const LearnView: React.FC<LearnViewProps> = ({ progress, onGoalChange, onStart, onImportMidi, onClose }) => {
  const { theme, t, language } = useSettings();
  const nextId = useMemo(() => nextLessonId(LESSON_IDS, progress), [progress]);
  const next = findLesson(nextId) ?? LESSONS[0];
  const { minutes, ratio, streak } = todayProgress(progress, Date.now());
  const isNew = Object.keys(progress.lessons).length === 0;

  return (
    <div className={`flex-1 min-h-0 overflow-y-auto ${theme.toolbarText}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 grid gap-8 lg:grid-cols-[19rem_minmax(0,1fr)]">
        <section aria-labelledby="learn-today" className="flex flex-col gap-5 lg:sticky lg:top-6 self-start">
          <button type="button" onClick={onClose} className="kp-ctl self-start pr-3 text-xs"><ArrowLeft className="w-4 h-4" />{t.learn.back}</button>
          <div className="flex items-baseline justify-between">
            <h2 id="learn-today" className="text-2xl font-bold">{t.learn.today}</h2>
            <label className={`text-xs flex items-center gap-1.5 ${theme.mutedText}`}>
              {t.learn.goal}
              <select value={progress.goalMinutes} onChange={event => onGoalChange(Number(event.target.value))} className="kp-field text-xs">
                {GOAL_CHOICES.map(choice => <option key={choice} value={choice}>{t.learn.minutes.replace('{count}', String(choice))}</option>)}
              </select>
            </label>
          </div>
          <div>
            <p className="tabular-nums"><strong className="text-5xl">{minutes}</strong><span className={`text-lg ${theme.mutedText}`}> / {t.learn.minutes.replace('{count}', String(progress.goalMinutes))}</span></p>
            <div className="kp-slot mt-3"><div className="h-full rounded-full bg-[color:var(--kp-played)]" style={{ width: `${ratio * 100}%` }} /></div>
            <p className="mt-2 text-sm">
              {ratio >= 1 && `${t.learn.goalReached} `}{streak > 0 ? t.learn.streak.replace('{count}', String(streak)) : t.learn.noStreak}
            </p>
          </div>
          <button type="button" onClick={() => onStart(next.id, 'both', 'practice')} className="kp-ctl kp-ctl--main kp-ctl--big">
            {isNew ? t.learn.startFirst : t.learn.continueWith.replace('{title}', next.title[language])}
          </button>
          <PracticeHeatmap progress={progress} />
        </section>

        <section aria-labelledby="learn-course" className="min-w-0 flex flex-col gap-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 id="learn-course" className="text-2xl font-bold">{t.learn.course}</h2>
            <ol className={`flex flex-wrap gap-x-4 text-xs ${theme.mutedText}`}>
              {t.learn.starGoals.map((goal, index) => <li key={goal}>{'★'.repeat(index + 1)} {goal}</li>)}
            </ol>
          </div>
          {UNITS.map(unit => (
            <div key={unit.id}>
              <h3 className={`text-sm font-bold mb-1 ${theme.mutedText}`}>{unit.title[language]}</h3>
              <ul>
                {LESSONS.filter(lesson => lesson.unit === unit.id).map(lesson => (
                  <LessonRow key={lesson.id} lesson={lesson} progress={progress} isNext={lesson.id === nextId} onStart={onStart} />
                ))}
              </ul>
            </div>
          ))}
          <button type="button" onClick={onImportMidi} className="kp-ctl self-start px-3 text-xs">
            <FileUp className="w-4 h-4" />{t.learn.ownMusic}
          </button>
        </section>
      </div>
    </div>
  );
};

export default LearnView;
