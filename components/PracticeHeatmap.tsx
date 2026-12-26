import React, { useMemo } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { MIN_PRACTICE_DAY_MS, heatmapWeeks, type Progress } from '../services/progress';

const WEEKS = 20;
const LEVEL_OPACITY = [0, 0.3, 0.55, 0.8, 1];
const toMinutes = (ms: number) => Math.round(ms / 60_000);

/** Practice per day, a column per week, like a commit graph. */
const PracticeHeatmap: React.FC<{ progress: Progress }> = ({ progress }) => {
  const { theme, t, language } = useSettings();
  const weeks = useMemo(() => heatmapWeeks(progress, Date.now(), WEEKS), [progress]);
  const days = weeks.flat();
  const summary = t.learn.historySummary
    .replace('{weeks}', String(WEEKS))
    .replace('{days}', String(days.filter(day => day.ms >= MIN_PRACTICE_DAY_MS).length))
    .replace('{minutes}', String(toMinutes(days.reduce((sum, day) => sum + day.ms, 0))));
  const dateFormat = new Intl.DateTimeFormat(language === 'zh' ? 'zh-CN' : 'en', { month: 'short', day: 'numeric' });

  return (
    <figure className="flex flex-col gap-2">
      <div role="img" aria-label={summary} className="grid grid-flow-col grid-rows-7 gap-[3px]" style={{ gridAutoColumns: 'minmax(0, 1fr)' }}>
        {days.map(({ key, ms, level, isFuture }) => (
          <span
            key={key}
            title={isFuture ? undefined : t.learn.dayDetail.replace('{date}', dateFormat.format(new Date(`${key}T12:00`))).replace('{minutes}', String(toMinutes(ms)))}
            className={`relative aspect-square rounded-[2px] overflow-hidden ${isFuture ? 'opacity-0' : 'bg-[color:var(--kp-hover-bg)]'}`}
          >
            <span className="absolute inset-0 bg-[color:var(--kp-played)]" style={{ opacity: LEVEL_OPACITY[level] }} />
          </span>
        ))}
      </div>
      <figcaption className={`text-xs ${theme.mutedText}`}>{summary}</figcaption>
    </figure>
  );
};

export default PracticeHeatmap;
