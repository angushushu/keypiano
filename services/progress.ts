// Practice time per day and best result per lesson. Kept in localStorage: it is
// small, and nothing about a player's practice leaves the browser.

export interface PracticeDay { ms: number; notes: number }
export interface LessonResult { stars: number; accuracy: number; bestCombo: number }
export interface LessonRecord extends LessonResult { plays: number; lastPlayedAt: number }
export interface Progress {
    goalMinutes: number;
    /** Keyed by local calendar day, `YYYY-MM-DD`. */
    days: Record<string, PracticeDay>;
    lessons: Record<string, LessonRecord>;
}

export const PROGRESS_STORAGE_KEY = 'keypiano.progress.v1';
export const GOAL_CHOICES = [5, 10, 20, 30];
export const MAX_STARS = 3;
/** Notes further apart than this are separate bursts; the pause is not practice. */
export const IDLE_GAP_MS = 5000;
/** Less than this is trying the keys, not a practice day. */
export const MIN_PRACTICE_DAY_MS = 60_000;
export const EMPTY_PROGRESS: Progress = { goalMinutes: 10, days: {}, lessons: {} };

const DAYS_PER_WEEK = 7;
const NOON_HOUR = 12;

export const dayKey = (time: number) => {
    const date = new Date(time);
    return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(part => String(part).padStart(2, '0')).join('-');
};

/** Noon `offset` days away. Noon exists on every day, including clock changes. */
const shiftDay = (time: number, offset: number) => {
    const date = new Date(time);
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset, NOON_HOUR).getTime();
};

/** Practice time between two notes: none after a pause, or when the clock was set back. */
export const countedGap = (previous: number, now: number) => {
    const gap = now - previous;
    return gap >= 0 && gap <= IDLE_GAP_MS ? gap : 0;
};

export function addActivity(progress: Progress, now: number, { ms, notes }: PracticeDay): Progress {
    const key = dayKey(now);
    const day = progress.days[key] ?? { ms: 0, notes: 0 };
    return { ...progress, days: { ...progress.days, [key]: { ms: day.ms + ms, notes: day.notes + notes } } };
}

const isPracticeDay = (progress: Progress, time: number) => (progress.days[dayKey(time)]?.ms ?? 0) >= MIN_PRACTICE_DAY_MS;

/** Practice days in a row, ending today or, while today is still open, yesterday. */
export function streakOf(progress: Progress, now: number): number {
    let streak = 0;
    const start = isPracticeDay(progress, now) ? 0 : 1;
    while (isPracticeDay(progress, shiftDay(now, -(start + streak)))) streak++;
    return streak;
}

export function todayProgress(progress: Progress, now: number) {
    const played = (progress.days[dayKey(now)]?.ms ?? 0) / 60_000;
    return { minutes: Math.floor(played), ratio: Math.min(1, played / progress.goalMinutes), streak: streakOf(progress, now) };
}

export function withResult(progress: Progress, lessonId: string, result: LessonResult, now: number): Progress {
    const previous = progress.lessons[lessonId];
    return {
        ...progress,
        lessons: {
            ...progress.lessons,
            [lessonId]: {
                stars: Math.max(previous?.stars ?? 0, result.stars),
                accuracy: Math.max(previous?.accuracy ?? 0, result.accuracy),
                bestCombo: Math.max(previous?.bestCombo ?? 0, result.bestCombo),
                plays: (previous?.plays ?? 0) + 1,
                lastPlayedAt: now,
            },
        },
    };
}

/** The first lesson not finished yet; once all are, the one with the fewest stars. */
export function nextLessonId(ids: string[], progress: Progress): string {
    const stars = (id: string) => progress.lessons[id]?.stars ?? 0;
    return ids.find(id => stars(id) === 0) ?? ids.reduce((weakest, id) => (stars(id) < stars(weakest) ? id : weakest));
}

export interface HeatmapDay { key: string; ms: number; level: number; isFuture: boolean }

/** 0 nothing, 1 some, 2 at least half the goal, 3 the goal, 4 twice the goal. */
const heatLevel = (ms: number, goalMinutes: number) => {
    const ratio = ms / (goalMinutes * 60_000);
    if (ms === 0) return 0;
    if (ratio >= 2) return 4;
    if (ratio >= 1) return 3;
    return ratio >= 0.5 ? 2 : 1;
};

/** Whole weeks, Monday first, the last one containing today. */
export function heatmapWeeks(progress: Progress, now: number, weekCount: number): HeatmapDay[][] {
    const daysSinceMonday = (new Date(now).getDay() + DAYS_PER_WEEK - 1) % DAYS_PER_WEEK;
    const first = -daysSinceMonday - (weekCount - 1) * DAYS_PER_WEEK;
    return Array.from({ length: weekCount }, (_, week) => Array.from({ length: DAYS_PER_WEEK }, (_, weekday) => {
        const offset = first + week * DAYS_PER_WEEK + weekday;
        const key = dayKey(shiftDay(now, offset));
        const ms = progress.days[key]?.ms ?? 0;
        return { key, ms, level: heatLevel(ms, progress.goalMinutes), isFuture: offset > 0 };
    }));
}

// ─── Storage ────────────────────────────────────────────────────

const isRecord = (value: unknown): value is Record<string, unknown> => (
    typeof value === 'object' && value !== null && !Array.isArray(value)
);
const isCount = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value) && value >= 0;

const parseDays = (value: unknown): Progress['days'] => Object.fromEntries(
    Object.entries(isRecord(value) ? value : {}).flatMap(([key, day]) => (
        /^\d{4}-\d{2}-\d{2}$/.test(key) && isRecord(day) && isCount(day.ms) && isCount(day.notes)
            ? [[key, { ms: day.ms, notes: day.notes }]] : []
    )),
);

const parseLessons = (value: unknown): Progress['lessons'] => Object.fromEntries(
    Object.entries(isRecord(value) ? value : {}).flatMap(([id, lesson]) => {
        if (!isRecord(lesson)) return [];
        const { stars, accuracy, bestCombo, plays, lastPlayedAt } = lesson;
        if (![stars, accuracy, bestCombo, plays, lastPlayedAt].every(isCount)) return [];
        return [[id, {
            stars: Math.min(MAX_STARS, Math.floor(stars as number)),
            accuracy: Math.min(1, accuracy as number),
            bestCombo: bestCombo as number, plays: plays as number, lastPlayedAt: lastPlayedAt as number,
        }]];
    }),
);

/** Stored data may come from another version or have been edited, so bad fields fall back one by one. */
export function parseProgress(json: string | null): Progress {
    let raw: unknown;
    try { raw = JSON.parse(json ?? 'null'); } catch { return EMPTY_PROGRESS; }
    if (!isRecord(raw)) return EMPTY_PROGRESS;
    return {
        goalMinutes: GOAL_CHOICES.includes(raw.goalMinutes as number) ? raw.goalMinutes as number : EMPTY_PROGRESS.goalMinutes,
        days: parseDays(raw.days),
        lessons: parseLessons(raw.lessons),
    };
}
