import assert from 'node:assert/strict';
import { handsOf, LESSONS, lessonToEvents, parseVoice, UNITS } from '../services/songbook';
import { accuracyOf, countExpected, matchFollowPress, practiceGates, recordPress, starsFor, startTally } from '../services/practiceScore';
import { addActivity, countedGap, dayKey, EMPTY_PROGRESS, heatmapWeeks, IDLE_GAP_MS, nextLessonId, parseProgress, streakOf, withResult } from '../services/progress';
import { planPiece } from '../services/autoFingering';
import { eventsToRollNotes, rollNotesToEvents } from '../services/pianoRoll';
import { buildPracticeGuide, GUIDE_NOW } from '../services/practiceGuide';
import { sanitizeEvents } from '../services/takeStore';
import { gateIndexAt } from '../services/waitGate';
import { KEYMAP_PRESETS } from '../constants';
import type { RecordedEvent } from '../types';

const note = (time: number, name: string, length = 200): RecordedEvent[] => [
    { type: 'on', time, note: name, transpose: 0, instrumentId: 'salamander' },
    { type: 'off', time: time + length, note: name, transpose: 0, instrumentId: 'salamander' },
];
const score = (...parts: RecordedEvent[][]) => parts.flat().sort((a, b) => a.time - b.time);
const DAY = 86_400_000;
const NOON = new Date(2026, 11, 26, 12).getTime();

export const learningTests: { name: string; run: () => void | Promise<void> }[] = [
    // ─── Songbook ──────────────────────────────────────────────
    { name: 'jianpu tokens carry pitch, octave, accidental, length and chords', run: () => {
        const { notes, bars } = parseVoice("1 #4' b7,_ 0_ 5. 1+3+5--");
        assert.deepEqual(notes.map(({ startBeat, beats, semitone }) => [startBeat, beats, semitone]), [
            [0, 1, 0], [1, 1, 18], [2, 0.5, -2], [3, 1.5, 7], [4.5, 3, 0], [4.5, 3, 4], [4.5, 3, 7],
        ]);
        assert.deepEqual(bars, [7.5]);
        assert.throws(() => parseVoice('1 x 3'), /x/);
    } },
    { name: 'every lesson fills its bars exactly and both hands end together', run: () => {
        for (const lesson of LESSONS) {
            const voices = [lesson.right, ...(lesson.left ? [lesson.left] : [])].map(parseVoice);
            const pickup = lesson.pickupBeats ?? 0;
            for (const { bars } of voices) {
                bars.forEach((beats, index) => {
                    const isPickup = pickup > 0 && index === 0;
                    const isShortEnd = pickup > 0 && index === bars.length - 1;
                    const expected = isPickup ? pickup : isShortEnd ? lesson.beatsPerBar - pickup : lesson.beatsPerBar;
                    assert.equal(beats, expected, `${lesson.id} bar ${index + 1}`);
                });
            }
            if (voices[1]) assert.equal(voices[1].bars.length, voices[0].bars.length, `${lesson.id} hands differ in length`);
        }
    } },
    { name: 'lesson ids are unique, belong to a unit and are named in both languages', run: () => {
        assert.equal(new Set(LESSONS.map(lesson => lesson.id)).size, LESSONS.length);
        for (const lesson of LESSONS) {
            assert.ok(UNITS.some(unit => unit.id === lesson.unit), lesson.id);
            for (const text of [lesson.title, lesson.focus]) assert.ok(text.en && text.zh, lesson.id);
        }
        for (const unit of UNITS) assert.ok(LESSONS.some(lesson => lesson.unit === unit.id), `${unit.id} is empty`);
    } },
    { name: 'lesson events are ordered, paired and leave a bar to get ready', run: () => {
        for (const lesson of LESSONS) {
            for (const hand of handsOf(lesson)) {
                const events = lessonToEvents(lesson, hand);
                assert.ok(events[0].time > 0, `${lesson.id} starts immediately`);
                events.forEach((evt, i) => assert.ok(i === 0 || evt.time >= events[i - 1].time, `${lesson.id} out of order`));
                const ons = events.filter(evt => evt.type === 'on').map(evt => evt.noteId).sort();
                const offs = events.filter(evt => evt.type === 'off').map(evt => evt.noteId).sort();
                assert.deepEqual(ons, offs);
            }
        }
    } },
    { name: 'a hand part contains only that hand, and both parts make the piece', run: () => {
        const lesson = LESSONS.find(item => item.left);
        assert.ok(lesson);
        assert.deepEqual(handsOf(lesson), ['right', 'left', 'both']);
        const count = (hand: 'right' | 'left' | 'both') => lessonToEvents(lesson, hand).length;
        assert.equal(count('right') + count('left'), count('both'));
    } },
    { name: 'every lesson can be played on the default map with and without a numpad', run: () => {
        for (const lesson of LESSONS) {
            for (const useNumpad of [true, false]) {
                const plan = planPiece(lessonToEvents(lesson, 'both'), KEYMAP_PRESETS.freepiano.map, 0, { useNumpad });
                assert.deepEqual(plan.issues.filter(issue => issue.type === 'unreachable'), [], `${lesson.id} numpad=${useNumpad}`);
            }
        }
    } },
    { name: 'a left-hand part is fingered for the left hand, alone and with the right', run: () => {
        for (const lesson of LESSONS.filter(item => item.left)) {
            for (const hand of ['left', 'both'] as const) {
                for (const useNumpad of [true, false]) {
                    const events = lessonToEvents(lesson, hand);
                    const { assignments, issues } = planPiece(events, KEYMAP_PRESETS.freepiano.map, 0, { useNumpad });
                    const strays = events.filter(evt => evt.type === 'on' && evt.hand === 'left' && assignments.get(evt)?.hand !== 'left');
                    assert.ok(events.some(evt => evt.hand === 'left'));
                    assert.equal(strays.length, 0, `${lesson.id} ${hand} numpad=${useNumpad}`);
                    assert.deepEqual(issues, [], `${lesson.id} ${hand} numpad=${useNumpad}`);
                }
            }
        }
    } },
    // ─── Scoring ───────────────────────────────────────────────
    { name: 'a tally counts presses and runs of right ones', run: () => {
        const presses: ['hit' | 'miss', number][] = [['hit', 0], ['hit', 500], ['miss', 1000], ['miss', 1000], ['hit', 1000]];
        const tally = presses.reduce((acc, [outcome, time]) => recordPress(acc, outcome, time, 60), startTally(3));
        assert.equal(tally.hits, 3);
        assert.equal(tally.mistakes, 2);
        assert.equal(tally.combo, 1);
        assert.equal(tally.bestCombo, 2);
        assert.equal(accuracyOf(tally), 3 / 5);
        assert.equal(accuracyOf(startTally(0)), 0);
    } },
    { name: 'skipped notes lower accuracy because they were expected', run: () => {
        const events = score(note(0, 'C4'), note(0, 'E4'), note(500, 'G4'));
        assert.equal(countExpected(events, 0), 3);
        assert.equal(countExpected(events, 100), 1);
        assert.equal(accuracyOf(recordPress(startTally(3), 'hit', 0, 60)), 1 / 3);
    } },
    { name: 'a note played again after a pause is counted once', run: () => {
        const half = [60, 64].reduce((acc, pitch) => recordPress(acc, 'hit', 1000, pitch), startTally(3));
        const whole = [60, 64, 67].reduce((acc, pitch) => recordPress(acc, 'hit', 1000, pitch), half);
        assert.equal(whole.hits, 3);
        assert.equal(whole.bestCombo, 3);
        assert.equal(accuracyOf(whole), 1);
        assert.equal(recordPress(whole, 'hit', 2000, 60).hits, 4, 'the same pitch in a later chord is a new note');
    } },
    { name: 'stars go from finishing, to clean, to in time without waiting', run: () => {
        assert.equal(starsFor({ accuracy: 0.3, usedWait: true, minSpeed: 1 }), 0);
        assert.equal(starsFor({ accuracy: 0.8, usedWait: true, minSpeed: 1 }), 1);
        assert.equal(starsFor({ accuracy: 13 / 14, usedWait: true, minSpeed: 1 }), 2, 'one slip in the shortest lesson still earns the second star');
        assert.equal(starsFor({ accuracy: 0.92, usedWait: false, minSpeed: 0.75 }), 2);
        assert.equal(starsFor({ accuracy: 0.92, usedWait: false, minSpeed: 1 }), 3);
    } },
    { name: 'playing along matches the nearest unplayed note of that pitch, once', run: () => {
        const gates = practiceGates(score(note(1000, 'C4'), note(1400, 'C4'), note(1400, 'E4')), 0);
        const first = matchFollowPress(gates, 60, 1150, 1);
        assert.equal(first?.timeMs, 1000);
        const second = matchFollowPress(first!.gates, 60, 1150, 1);
        assert.equal(second?.timeMs, 1400, 'the first C is already taken');
        assert.equal(matchFollowPress(gates, 62, 1000, 1), null, 'D is not in the piece');
        assert.equal(matchFollowPress(gates, 60, 500, 1), null, 'far too early');
        assert.equal(matchFollowPress(gates, 60, 850, 0.25), null, 'the window is real time, so it narrows at slow speed');
        assert.deepEqual(gates.map(gate => gate.hit), [[], []], 'matching does not modify the gates');
    } },
    { name: 'a wrong press belongs to the last chord that has started', run: () => {
        const gates = practiceGates(score(note(500, 'C4'), note(1000, 'D4')), 0);
        assert.equal(gateIndexAt(gates, 499), -1, 'warming up before the first note');
        assert.equal(gateIndexAt(gates, 500), 0);
        assert.equal(gateIndexAt(gates, 999), 0);
        assert.equal(gateIndexAt(gates, 5000), 1);
        assert.equal(gateIndexAt([], 0), -1);
    } },
    // ─── Progress ──────────────────────────────────────────────
    { name: 'practice time adds up per local day', run: () => {
        const one = addActivity(EMPTY_PROGRESS, NOON, { ms: 40_000, notes: 30 });
        const two = addActivity(one, NOON + 1000, { ms: 30_000, notes: 5 });
        assert.deepEqual(two.days[dayKey(NOON)], { ms: 70_000, notes: 35 });
        assert.deepEqual(EMPTY_PROGRESS.days, {}, 'the previous value is untouched');
        assert.equal(dayKey(new Date(2026, 0, 5, 23, 59).getTime()), '2026-01-05');
    } },
    { name: 'a streak survives until today is over and ends after a missed day', run: () => {
        const practise = (daysAgo: number[]) => daysAgo.reduce((acc, n) => addActivity(acc, NOON - n * DAY, { ms: 90_000, notes: 1 }), EMPTY_PROGRESS);
        assert.equal(streakOf(practise([0, 1, 2]), NOON), 3);
        assert.equal(streakOf(practise([1, 2]), NOON), 2, 'today has not been missed yet');
        assert.equal(streakOf(practise([2, 3]), NOON), 0);
        assert.equal(streakOf(addActivity(EMPTY_PROGRESS, NOON, { ms: 5_000, notes: 3 }), NOON), 0, 'a few stray notes are not a practice day');
    } },
    { name: 'a lesson keeps its best result and counts every run', run: () => {
        const first = withResult(EMPTY_PROGRESS, 'ode', { stars: 2, accuracy: 0.96, bestCombo: 30 }, NOON);
        const second = withResult(first, 'ode', { stars: 1, accuracy: 0.7, bestCombo: 41 }, NOON + 1);
        assert.deepEqual(second.lessons.ode, { stars: 2, accuracy: 0.96, bestCombo: 41, plays: 2, lastPlayedAt: NOON + 1 });
    } },
    { name: 'the next lesson is the first unfinished one, then the weakest', run: () => {
        const result = (stars: number) => ({ stars, accuracy: 1, bestCombo: 1 });
        const ids = ['a', 'b', 'c'];
        assert.equal(nextLessonId(ids, EMPTY_PROGRESS), 'a');
        const partly = withResult(withResult(EMPTY_PROGRESS, 'a', result(1), NOON), 'c', result(1), NOON);
        assert.equal(nextLessonId(ids, partly), 'b');
        const all = withResult(withResult(partly, 'b', result(1), NOON), 'a', result(3), NOON);
        assert.equal(nextLessonId(ids, all), 'b');
    } },
    { name: 'only a short step forward in time counts as practice', run: () => {
        assert.equal(countedGap(1000, 1400), 400);
        assert.equal(countedGap(1000, 1000 + IDLE_GAP_MS), IDLE_GAP_MS);
        assert.equal(countedGap(1000, 1001 + IDLE_GAP_MS), 0);
        assert.equal(countedGap(3_600_000, 0), 0, 'the clock was set back');
    } },
    { name: 'stored progress is validated field by field', run: () => {
        const parsed = parseProgress(JSON.stringify({
            goalMinutes: 999,
            days: { '2026-12-26': { ms: 1000, notes: 2 }, nonsense: { ms: 5, notes: 1 }, '2026-12-25': { ms: 'x' } },
            lessons: { ode: { stars: 9, accuracy: 0.5, bestCombo: 3, plays: 1, lastPlayedAt: 5 }, bad: null },
        }));
        assert.equal(parsed.goalMinutes, EMPTY_PROGRESS.goalMinutes);
        assert.deepEqual(parsed.days, { '2026-12-26': { ms: 1000, notes: 2 } });
        assert.equal(parsed.lessons.ode.stars, 3);
        assert.equal('bad' in parsed.lessons, false);
        assert.deepEqual(parseProgress('{broken'), EMPTY_PROGRESS);
        assert.deepEqual(parseProgress(null), EMPTY_PROGRESS);
    } },
    { name: 'the heatmap ends today, starts weeks on Monday and grades by the goal', run: () => {
        const progress = addActivity(EMPTY_PROGRESS, NOON, { ms: EMPTY_PROGRESS.goalMinutes * 60_000, notes: 9 });
        const weeks = heatmapWeeks(progress, NOON, 4);
        assert.equal(weeks.length, 4);
        assert.equal(new Date(`${weeks[0][0].key}T12:00`).getDay(), 1);
        const last = weeks[3].filter(day => !day.isFuture).at(-1);
        assert.equal(last?.key, dayKey(NOON));
        assert.equal(last?.level, 3);
        assert.equal(weeks[0][0].level, 0);
    } },
    // ─── Stored recordings ─────────────────────────────────────
    { name: 'a recorded sharp keeps its modifier in the guide and in storage', run: () => {
        const [on, off] = note(0, 'F4');
        const recorded = { ...on, code: 'KeyR', transpose: 1, modifier: 1 as const };
        const { keys } = buildPracticeGuide([{ evt: recorded, level: GUIDE_NOW }], new Map(), true);
        assert.deepEqual([...keys.keys()].sort(), ['KeyR', 'ShiftLeft']);
        assert.equal(sanitizeEvents([recorded])[0].modifier, 1);
        assert.equal('modifier' in sanitizeEvents([{ ...recorded, modifier: 7 }])[0], false);
        const [moved] = eventsToRollNotes([recorded, off]).map(item => ({ ...item, pitch: item.pitch + 2 }));
        assert.equal('modifier' in rollNotesToEvents([moved])[0], false, 'another pitch has another key');
    } },
    { name: 'a stored lesson keeps the hand it is written for', run: () => {
        assert.equal(sanitizeEvents([{ ...note(0, 'C3')[0], hand: 'left' }])[0].hand, 'left');
        assert.equal('hand' in sanitizeEvents([{ ...note(0, 'C3')[0], hand: 'third' }])[0], false);
    } },
];
