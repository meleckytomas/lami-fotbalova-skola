"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const script = fs.readFileSync(path.join(__dirname, "..", "progress.js"), "utf8");
const KEY = "lami-progress";
const BACKUP = "lami-progress-before-academy";
const plain = (value) => JSON.parse(JSON.stringify(value));
const envelope = (progress) => JSON.stringify({ format: "lami-backup", version: 2, progress });
const historyRecord = (id, goals = 0, extra = {}) => ({
  id, date: "2026-11-03T12:00:00.000Z", grade: 3, mode: "numbers", topic: "all",
  topicTitle: "Numbers", goals, length: 10, stars: 0, score: 0, ...extra
});
const checkpointQuestion = (extra = {}) => ({
  question: "Kolik je 1 + 1?", options: [1, 2, 3, 4], correctAnswer: 2,
  explanation: "1 + 1 = 2.", category: "addition", grade: 3, topic: "m3-addition",
  topicTitle: "Addition", difficulty: "medium", ...extra
});
const checkpoint = (extra = {}) => ({
  mode: "math", grade: 3, topic: "all", difficulty: "medium", matchLength: 5,
  focusSkill: null, specialMode: null, challengeKey: null, selectedKeeper: "kuba", currentRound: 0,
  questions: Array.from({ length: 5 }, () => checkpointQuestion()), selectedAnswer: null,
  isLocked: false, score: 0, goals: 0, correct: 0, wrong: 0, streak: 0, bestStreak: 0,
  feedback: null, commentary: "Ready", phase: "ready", shot: "", ...extra
});
const answeredCheckpoint = (extra = {}) => checkpoint({
  selectedAnswer: "2", isLocked: true, score: 100, goals: 1, correct: 1, streak: 1, bestStreak: 1,
  feedback: { type: "success", title: "Goal!", message: "Correct." }, phase: "shooting", shot: "goal-shot",
  ...extra
});

function setup(raw, options = {}) {
  const data = new Map(raw === undefined ? [] : [[KEY, raw]]);
  const writes = [];
  const storage = {
    getItem(key) {
      if (options.readError) throw new Error("SecurityError");
      return data.has(key) ? data.get(key) : null;
    },
    setItem(key, value) {
      if (options.writeError || options.failKey === key) throw new Error("QuotaExceededError");
      writes.push(key);
      data.set(key, String(value));
    }
  };
  const context = { window: {} };
  Object.defineProperty(context, "localStorage", {
    get() {
      if (options.getterError) throw new Error("SecurityError");
      return storage;
    }
  });
  vm.runInNewContext(script, context, { filename: "progress.js" });
  return { api: context.window.LamiStorage, data, writes, options };
}

const legacy = {
  xp: 8765, totalStars: 77, totalGoals: 432, bestStreak: 13,
  englishMatches: 29, czechMatches: 31,
  rewards: ["first-goal", "retired-reward-not-in-catalog", "custom-shirt"],
  selectedShirt: "custom-shirt", selectedCelebration: "slide",
  dailyChallenge: { key: "2026-11-02", done: true, stars: 3 },
  weeklyCup: { week: "2026-W45", completed: 12 },
  championships: { "legacy-numbers": { bestStars: 3, played: 26 } },
  skills: { multiplication: { correct: 120, total: 140 } }
};

test("exports exactly the storage API without a DOM", () => {
  assert.deepEqual(Object.keys(setup().api).sort(), ["load", "merge", "parseBackup", "save"]);
});

test("legacy migration preserves every existing field and unknown reward IDs", () => {
  const raw = JSON.stringify(legacy);
  const { api, data } = setup(raw);
  const loaded = plain(api.load());
  for (const [key, value] of Object.entries(legacy)) assert.deepEqual(loaded[key], value, key);
  assert.equal(loaded.version, 2);
  assert.equal(loaded.grade, 3);
  assert.equal(data.get(BACKUP), raw);
  assert.equal(data.get(KEY), raw);
  assert.equal(api.save(loaded), true);
  assert.deepEqual(plain(api.load()), loaded);
});

test("veterans start a fresh academy without losing lifetime progress", () => {
  const { api } = setup(JSON.stringify({ ...legacy, academy: { goals: 900, stars: 900, matches: 900,
    activities: 900, subjects: ["numbers"] }, topicStats: { old: { total: 100 } } }));
  const value = plain(api.load());
  assert.deepEqual(value.academy, { goals: 0, stars: 0, matches: 0, activities: 0, subjects: [] });
  assert.deepEqual(value.topicStats, {});
  assert.equal(value.totalGoals, legacy.totalGoals);
  assert.deepEqual(value.rewards, legacy.rewards);
});

test("empty storage has independent complete version 2 defaults", () => {
  const { api, data } = setup();
  const value = plain(api.load());
  assert.deepEqual(value, {
    version: 2, xp: 0, totalStars: 0, totalGoals: 0, bestStreak: 0, englishMatches: 0, czechMatches: 0,
    rewards: [], selectedShirt: "academy-shirt", selectedCelebration: "jump", dailyChallenge: null,
    weeklyCup: { week: "", completed: 0 }, championships: {}, skills: {}, grade: 3,
    topicStats: {}, gradeSkills: {}, recentQuestions: [], history: [],
    academy: { goals: 0, stars: 0, matches: 0, activities: 0, subjects: [] }, activityLog: {},
    activeMatch: null, selectedStadium: null, settings: { sound: false, reducedMotion: false }, dailyCompletions: {}
  });
  const other = api.load();
  other.rewards.push("only-this-load");
  assert.deepEqual(plain(api.load()), value);
  assert.equal(data.size, 0);
});

test("version 2 academy, preferences, and nested stats survive round trip", () => {
  const { api } = setup();
  const progress = api.parseBackup(envelope({ ...legacy, version: 2, grade: 2,
    academy: { goals: 11, stars: 8, matches: 4, activities: 2, subjects: ["numbers", "english"] },
    settings: { sound: true, reducedMotion: true }, selectedStadium: 2,
    topicStats: { topic: { correct: 3, total: 5 } }, gradeSkills: { "2:english": { correct: 4, total: 6 } },
    activityLog: { "session-1": { completed: 1 } }, recentQuestions: ["q1", "q2"],
    history: [historyRecord("match-1", 3)]
  }));
  assert.equal(api.save(progress), true);
  assert.deepEqual(plain(api.load()), plain(progress));
  assert.equal(progress.academy.goals, 11);
  assert.equal(progress.selectedStadium, 2);
});

test("stadium indices 0 through 50 survive normalization and invalid values become null", () => {
  for (const selectedStadium of [0, 1, 25, 50]) {
    const { api } = setup(JSON.stringify({ version: 2, selectedStadium }));
    assert.equal(api.load().selectedStadium, selectedStadium);
    const parsed = api.parseBackup(envelope({ version: 2, selectedStadium }));
    assert.equal(parsed.selectedStadium, selectedStadium);
    assert.equal(api.save(parsed), true);
    assert.equal(api.load().selectedStadium, selectedStadium);
    assert.equal(api.merge(parsed, {}).selectedStadium, selectedStadium);
  }
  const { api } = setup();
  for (const selectedStadium of [null, -1, 51, 1.5, "2", true, {}, [], NaN, Infinity]) {
    assert.equal(api.save({ version: 2, selectedStadium }), true);
    assert.equal(api.load().selectedStadium, null);
    assert.equal(api.parseBackup(envelope({ version: 2, selectedStadium })).selectedStadium, null);
  }
});

test("only grades 2 and 3 survive and unsupported grades fall back to 3", () => {
  const { api } = setup();
  for (const grade of [2, 3]) {
    assert.equal(api.parseBackup(envelope({ version: 2, grade })).grade, grade);
    assert.equal(api.save({ version: 2, grade }), true);
    assert.equal(api.load().grade, grade);
  }
  for (const grade of [0, 1, 4, 9, -1, 2.5, "2", null, true, {}, [], NaN, Infinity]) {
    assert.equal(api.parseBackup(envelope({ version: 2, grade })).grade, 3);
    assert.equal(api.save({ version: 2, grade }), true);
    assert.equal(api.load().grade, 3);
  }
});

test("history uses a complete known schema with safe match bounds and numeric counters", () => {
  const { api } = setup();
  const good = historyRecord("valid", 4, { grade: 2, stars: 3, score: 500 });
  const broken = historyRecord("bounded", Infinity, { date: "2026-11-03T13:00:00+01:00",
    grade: 9, mode: {}, topic: [], topicTitle: "x".repeat(2049),
    length: 999, stars: 1000000, score: -5, unknown: { arbitrary: true } });
  const tiny = historyRecord("minimum", -1, { grade: "2", length: 0, stars: -1, score: 1.5 });
  const fractional = historyRecord("fractional", "5", { length: "10", stars: 2.5, score: NaN });
  assert.equal(api.save({ version: 2, history: [good, broken, tiny, fractional] }), true);
  const normalized = plain(api.load().history);
  assert.deepEqual(normalized, [good,
    historyRecord("bounded", 0, { mode: "", topic: "", topicTitle: "", stars: 3 }),
    historyRecord("minimum", 0, { length: 1 }),
    historyRecord("fractional", 0, { length: 1 })
  ]);
  for (const match of normalized) {
    assert.equal(Number.isFinite(new Date(match.date).getTime()), true);
    assert.doesNotThrow(() => "*".repeat(match.stars) + ".".repeat(3 - match.stars));
    assert.ok(match.goals >= 0 && match.goals <= match.length);
  }
  const capped = api.parseBackup(envelope({ version: 2,
    history: [historyRecord("goals", 999, { length: 5 })] }));
  assert.equal(capped.history[0].goals, 5);
  assert.deepEqual(plain(api.merge({ version: 2, history: normalized }, capped).history),
    [...normalized, historyRecord("goals", 5, { length: 5 })]);
});

test("history rejects invalid IDs and invalid ISO dates rather than rendering corrupt records", () => {
  const { api } = setup();
  const invalidDates = [null, undefined, "", "not-a-date", "11/03/2026", 123, {}, [],
    "2026-02-30T12:00:00.000Z", "2025-02-29", "2026-13-01T00:00:00.000Z",
    "2026-11-03T99:00:00.000Z", "x".repeat(201)];
  const invalidIds = [null, undefined, "", 3, {}, [], "x".repeat(201)];
  const records = [null, [], {}, { id: "missing-date" },
    ...invalidDates.map((date, i) => historyRecord(`date-${i}`, 0, { date })),
    ...invalidIds.map((id) => historyRecord(id)),
    historyRecord("leap-day", 1, { date: "2024-02-29T12:00:00.000Z" }),
    historyRecord("date-only", 2, { date: "2026-11-03" })];
  const result = api.parseBackup(envelope({ version: 2, history: records }));
  assert.deepEqual(plain(result.history), [
    historyRecord("leap-day", 1, { date: "2024-02-29T12:00:00.000Z" }),
    historyRecord("date-only", 2, { date: "2026-11-03T00:00:00.000Z" })
  ]);
});

test("recent question keys allow 2048 characters without expanding reward ID limits", () => {
  const { api } = setup();
  const passage = "passage:" + "x".repeat(500) + ":question:answer";
  const maximum = "m".repeat(2048);
  const parsed = api.parseBackup(envelope({ version: 2,
    recentQuestions: [passage, maximum, passage, "x".repeat(2049), "", null, 42],
    rewards: [passage, maximum, "valid-reward"] }));
  assert.deepEqual(plain(parsed.recentQuestions), [passage, maximum]);
  assert.deepEqual(plain(parsed.rewards), ["valid-reward"]);
  assert.equal(api.save(parsed), true);
  assert.deepEqual(plain(api.load().recentQuestions), [passage, maximum]);
  assert.deepEqual(plain(api.merge({}, parsed).recentQuestions), [passage, maximum]);
  const many = Array.from({ length: 100 }, (_, i) => `${passage}:${i}`);
  const merged = api.merge(parsed, { version: 2, recentQuestions: many });
  assert.deepEqual(plain(merged.recentQuestions), many.slice(-80));
  assert.deepEqual(plain(api.merge(merged, { version: 2, recentQuestions: many })), plain(merged));
});

test("malformed counters, strings, arrays, and settings normalize safely", () => {
  const { api } = setup();
  const value = plain(api.parseBackup(envelope({ version: 2, xp: -1, totalStars: 1.5,
    totalGoals: "500", bestStreak: null, englishMatches: {}, czechMatches: 7,
    rewards: ["future-id", "future-id", 1, null, "", "x".repeat(201)],
    grade: "2", selectedShirt: [], selectedCelebration: "x".repeat(201),
    weeklyCup: { week: 45, completed: -9 }, dailyChallenge: [],
    skills: { valid: { correct: "20", total: -1 } }, championships: [],
    academy: { matches: "15", activities: 2.5, subjects: [null, "english", "english"] },
    settings: { sound: "true", reducedMotion: 1 }, recentQuestions: "not-array", history: [null, {}]
  })));
  for (const key of ["xp", "totalStars", "totalGoals", "bestStreak", "englishMatches"]) {
    assert.equal(value[key], 0, key);
  }
  assert.equal(value.czechMatches, 7);
  assert.deepEqual(value.rewards, ["future-id"]);
  assert.equal(value.selectedShirt, "academy-shirt");
  assert.equal(value.selectedCelebration, "jump");
  assert.deepEqual(value.skills, { valid: { correct: 0, total: 0 } });
  assert.deepEqual(value.weeklyCup, { week: "", completed: 0 });
  assert.deepEqual(value.settings, { sound: false, reducedMotion: false });
  assert.deepEqual(value.academy.subjects, ["english"]);
  assert.deepEqual(value.history, []);
});

test("skill maps keep only typed correct/total records and clamp correct to total", () => {
  const source = { "legacy-key-not-in-catalog": { correct: 12, total: 15 },
    "3:english": { correct: 9, total: 4, unknown: { nested: true } },
    nullEntry: null, stringEntry: "broken", numberEntry: 7, boolEntry: true,
    arrayEntry: [{ correct: 1, total: 2 }], empty: {},
    malformed: { correct: "4", total: -1 }, nested: { correct: { value: 4 }, total: [8] } };
  const expected = { "legacy-key-not-in-catalog": { correct: 12, total: 15 },
    "3:english": { correct: 4, total: 4 }, empty: { correct: 0, total: 0 },
    malformed: { correct: 0, total: 0 }, nested: { correct: 0, total: 0 } };
  const { api } = setup(JSON.stringify({ version: 2, skills: source, gradeSkills: source, topicStats: source }));
  const value = api.load();
  const parsed = api.parseBackup(envelope({ version: 2, skills: source, gradeSkills: source, topicStats: source }));
  for (const field of ["skills", "gradeSkills", "topicStats"]) {
    assert.deepEqual(plain(value[field]), expected, field);
    assert.deepEqual(plain(parsed[field]), expected, field);
    assert.doesNotThrow(() => Object.values(value[field]).map((item) => `${item.correct}/${item.total}`));
    const fallback = value[field].nullEntry || { correct: 0, total: 0 };
    assert.deepEqual(plain(fallback), { correct: 0, total: 0 });
  }
  assert.equal(api.save(value), true);
  assert.deepEqual(plain(api.load()), plain(value));
  for (const invalid of [null, "broken", [], 42, true]) {
    const result = api.parseBackup(envelope({ version: 2, skills: invalid, gradeSkills: invalid, topicStats: invalid }));
    for (const field of ["skills", "gradeSkills", "topicStats"]) assert.deepEqual(plain(result[field]), {});
  }
});

test("championship maps preserve valid legacy keys but remove non-records and bound stars", () => {
  const input = { "retired-legacy-skill": { bestStars: 2, played: 45 }, "3:english": { bestStars: 999, played: 8 },
    nullEntry: null, stringEntry: "bad", arrayEntry: [], numberEntry: 3,
    malformed: { bestStars: "3", played: -1 }, empty: {},
    unknown: { bestStars: 3, played: 2, nested: { bad: true } } };
  const expected = { "retired-legacy-skill": { bestStars: 2, played: 45 },
    "3:english": { bestStars: 3, played: 8 }, malformed: { bestStars: 0, played: 0 },
    empty: { bestStars: 0, played: 0 }, unknown: { bestStars: 3, played: 2 } };
  const { api } = setup(JSON.stringify({ ...legacy, championships: input }));
  assert.deepEqual(plain(api.load().championships), expected);
  const value = api.parseBackup(envelope({ version: 2, championships: input }));
  assert.deepEqual(plain(value.championships), expected);
  assert.doesNotThrow(() => Object.values(value.championships).map((item) => `${item.bestStars}/${item.played}`));
  assert.equal(api.save(value), true);
  assert.deepEqual(plain(api.load().championships), expected);
});

test("typed stats merge per-field maxima safely and retain boolean activity records", () => {
  const { api } = setup();
  const current = { version: 2, skills: { legacy: { correct: 6, total: 10 }, broken: null },
    gradeSkills: { "3:english": { correct: 4, total: 9 } },
    topicStats: { topic: { correct: 3, total: 5 } },
    championships: { legacy: { bestStars: 2, played: 15 } }, activityLog: { first: true } };
  const imported = { version: 2, skills: { legacy: { correct: 8, total: 9 }, bad: "bad" },
    gradeSkills: { "3:english": { correct: 20, total: 6 }, bad: [] },
    topicStats: { topic: { correct: NaN, total: Infinity }, bad: false },
    championships: { legacy: { bestStars: 999, played: 3 }, bad: null }, activityLog: { second: true } };
  const value = api.merge(current, imported);
  assert.deepEqual(plain(value.skills), { legacy: { correct: 8, total: 10 } });
  assert.deepEqual(plain(value.gradeSkills), { "3:english": { correct: 6, total: 9 } });
  assert.deepEqual(plain(value.topicStats), { topic: { correct: 3, total: 5 } });
  assert.deepEqual(plain(value.championships), { legacy: { bestStars: 3, played: 15 } });
  assert.deepEqual(plain(value.activityLog), { first: true, second: true });
  assert.deepEqual(plain(api.merge(value, imported)), plain(value));
  assert.equal(api.save(value), true);
  assert.deepEqual(plain(api.load()), plain(value));
});

test("save rejects non-finite and fractional counters without mutating caller data", () => {
  const { api } = setup();
  const source = { ...legacy, xp: Infinity, totalStars: NaN, totalGoals: -Infinity, bestStreak: 2.5 };
  assert.equal(api.save(source), true);
  const result = api.load();
  for (const key of ["xp", "totalStars", "totalGoals", "bestStreak"]) assert.equal(result[key], 0);
  assert.equal(source.xp, Infinity);
  assert.equal(source.bestStreak, 2.5);
});

test("raw original is backed up once, before the first modified save", () => {
  const raw = JSON.stringify(legacy);
  const { api, data, writes } = setup(raw);
  assert.equal(api.save({ ...legacy, xp: 9000 }), true);
  assert.deepEqual(writes, [BACKUP, KEY]);
  assert.equal(data.get(BACKUP), raw);
  assert.equal(api.save({ ...legacy, xp: 9500 }), true);
  assert.equal(data.get(BACKUP), raw);
  assert.deepEqual(writes, [BACKUP, KEY, KEY]);
});

test("an existing raw backup is never replaced, even if empty", () => {
  const { api, data } = setup(JSON.stringify(legacy));
  data.set(BACKUP, "");
  api.load();
  assert.equal(api.save(legacy), true);
  assert.equal(data.get(BACKUP), "");
});

test("corrupt JSON and non-object saves fall back without crashing", () => {
  for (const raw of ["{broken", "null", "[]", "42", '"text"']) {
    const { api, data } = setup(raw);
    const value = api.load();
    assert.equal(value.version, 2);
    assert.equal(value.xp, 0);
    assert.deepEqual(plain(value.rewards), []);
    assert.equal(data.get(BACKUP), raw);
  }
});

test("localStorage getter and read security exceptions do not crash", () => {
  for (const option of ["getterError", "readError"]) {
    const { api } = setup(JSON.stringify(legacy), { [option]: true });
    assert.equal(api.load().xp, 0);
    assert.equal(api.save(legacy), false);
  }
});

test("quota failure during backup preserves readable legacy progress and original", () => {
  const raw = JSON.stringify(legacy);
  const { api, data } = setup(raw, { writeError: true });
  assert.equal(api.load().xp, legacy.xp);
  assert.equal(api.save({ ...legacy, xp: 9999 }), false);
  assert.equal(data.get(KEY), raw);
  assert.equal(data.has(BACKUP), false);
});

test("quota failure writing progress returns false and retains the raw backup", () => {
  const raw = JSON.stringify(legacy);
  const { api, data } = setup(raw, { failKey: KEY });
  assert.equal(api.save(legacy), false);
  assert.equal(data.get(KEY), raw);
  assert.equal(data.get(BACKUP), raw);
});

test("merging takes maxima, preserves legacy championship keys, and never grants rewards", () => {
  const { api } = setup();
  const left = api.parseBackup(envelope({ ...legacy, version: 2,
    academy: { goals: 7, stars: 4, matches: 2, activities: 1, subjects: ["numbers"] },
    topicStats: { topic: { correct: 7, total: 10 } },
    gradeSkills: { "3:english": { correct: 5, total: 8 } },
    activityLog: { day: { activities: 4 } },
    history: [historyRecord("same", 3), historyRecord("local", 1)], recentQuestions: ["q1", "q2"]
  }));
  const right = api.parseBackup(envelope({ version: 2, xp: 9000, totalGoals: 400,
    rewards: ["custom-shirt", "unknown-import-reward"],
    academy: { goals: 5, stars: 9, matches: 3, activities: 1, subjects: ["english", "numbers"] },
    championships: { "new-key": { played: 4, bestStars: 2 }, "legacy-numbers": { played: 2, bestStars: 1 } },
    skills: { multiplication: { correct: 125, total: 130 } },
    topicStats: { topic: { correct: 8, total: 9 } },
    gradeSkills: { "3:english": { correct: 3, total: 10 } },
    activityLog: { day: { activities: 3 }, other: { completed: 1 } },
    history: [historyRecord("same", 2), historyRecord("imported", 4)], recentQuestions: ["q2", "q3"]
  }));
  const before = JSON.stringify([left, right]);
  const result = plain(api.merge(left, right));
  assert.equal(result.xp, 9000);
  assert.equal(result.totalGoals, 432);
  assert.deepEqual(result.rewards, [...legacy.rewards, "unknown-import-reward"]);
  assert.deepEqual(result.skills.multiplication, { correct: 125, total: 140 });
  assert.deepEqual(result.championships["legacy-numbers"], legacy.championships["legacy-numbers"]);
  assert.deepEqual(result.championships["new-key"], { played: 4, bestStars: 2 });
  assert.deepEqual(result.topicStats.topic, { correct: 8, total: 10 });
  assert.deepEqual(result.gradeSkills["3:english"], { correct: 5, total: 10 });
  assert.equal(result.activityLog.day.activities, 4);
  assert.deepEqual(result.academy, { goals: 7, stars: 9, matches: 3, activities: 1, subjects: ["numbers", "english"] });
  assert.deepEqual(result.history, [historyRecord("same", 3), historyRecord("local", 1), historyRecord("imported", 4)]);
  assert.deepEqual(result.recentQuestions, ["q1", "q2", "q3"]);
  assert.deepEqual(plain(api.merge(result, right)), result);
  assert.deepEqual(plain(api.merge(result, result)), result);
  assert.equal(JSON.stringify([left, right]), before);
});

test("weekly and daily counts merge only within their own period", () => {
  const { api } = setup();
  const a = { ...legacy, dailyChallenge: { key: "2026-11-03", done: false, stars: 1 } };
  const b = { weeklyCup: { week: "2026-W45", completed: 8 },
    dailyChallenge: { key: "2026-11-03", done: true, stars: 3 } };
  const result = api.merge(a, b);
  assert.equal(result.weeklyCup.completed, 12);
  assert.deepEqual(plain(result.dailyChallenge), { key: "2026-11-03", done: true, stars: 3 });
  const newer = api.merge(result, { weeklyCup: { week: "2026-W46", completed: 1 } });
  assert.deepEqual(plain(newer.weeklyCup), { week: "2026-W46", completed: 1 });
  assert.deepEqual(plain(api.merge(newer, a).weeklyCup), plain(newer.weeklyCup));
});

test("history deduplication, recent keys, and oversized arrays stay bounded and idempotent", () => {
  const { api } = setup();
  const first = { version: 2, history: Array.from({ length: 150 }, (_, i) => historyRecord(`m${i}`, i % 11)),
    recentQuestions: Array.from({ length: 120 }, (_, i) => `q${i}`) };
  const imported = { version: 2, history: Array.from({ length: 120 }, (_, i) => historyRecord(`m${i + 100}`, i % 11)),
    recentQuestions: Array.from({ length: 120 }, (_, i) => `q${i + 60}`) };
  const merged = plain(api.merge(first, imported));
  assert.equal(merged.history.length, 100);
  assert.equal(new Set(merged.history.map((item) => item.id)).size, 100);
  assert.equal(merged.recentQuestions.length, 80);
  assert.equal(new Set(merged.recentQuestions).size, 80);
  assert.deepEqual(plain(api.merge(merged, imported)), merged);
  const huge = api.parseBackup(envelope({ version: 2,
    rewards: Array.from({ length: 5000 }, (_, i) => `reward-${i}`),
    academy: { subjects: Array.from({ length: 150 }, (_, i) => `subject-${i}`) }
  }));
  assert.equal(huge.rewards.length, 4096);
  assert.equal(huge.academy.subjects.length, 100);
});

test("parseBackup accepts only the version 2 backup envelope with an object payload", () => {
  const { api } = setup();
  assert.equal(api.parseBackup(envelope(legacy)).totalGoals, legacy.totalGoals);
  for (const text of ["{", "null", "[]", "42", JSON.stringify(legacy),
    JSON.stringify({ format: "other", version: 2, progress: {} }),
    JSON.stringify({ format: "lami-backup", version: 1, progress: {} }),
    JSON.stringify({ format: "lami-backup", version: "2", progress: {} }),
    JSON.stringify({ format: "lami-backup", version: 2, progress: null }),
    JSON.stringify({ format: "lami-backup", version: 2, progress: [] })]) {
    assert.throws(() => api.parseBackup(text), /Z\u00e1loha|z\u00e1loha/);
  }
  assert.throws(() => api.parseBackup({}), /JSON/);
});

test("parseBackup rejects files larger than 2 MB, including multibyte text", () => {
  const { api } = setup();
  assert.throws(() => api.parseBackup(" ".repeat(2 * 1024 * 1024 + 1)), /2 MB/);
  assert.throws(() => api.parseBackup(envelope({ extra: "\u010d".repeat(1024 * 1024) })), /2 MB/);
  assert.throws(() => api.parseBackup(envelope({ extra: "\ud83d\ude00".repeat(524288) })), /2 MB/);
});

test("activeMatch preserves a complete ready snapshot up to ten questions", () => {
  const { api } = setup();
  const match = checkpoint({ matchLength: 10, questions: Array.from({ length: 10 }, () => checkpointQuestion()) });
  const normalized = api.parseBackup(envelope({ version: 2, activeMatch: match }));
  assert.deepEqual(plain(normalized.activeMatch), match);
  assert.equal(api.save(normalized), true);
  assert.deepEqual(plain(api.load().activeMatch), match);
  assert.deepEqual(plain(api.merge(api.load(), { version: 2, activeMatch: checkpoint({ mode: "mix" }) }).activeMatch), match);
  assert.equal(api.merge({}, normalized).activeMatch, null);
});

test("shot history keeps goals, saves and unknown legacy shots without invalidating old scores", () => {
  const { api } = setup();
  const match = answeredCheckpoint({ currentRound: 2, correct: 2, goals: 2, wrong: 1, attempts: [null, false, true] });
  const read = (attempts) => api.parseBackup(envelope({ version: 2, activeMatch: { ...match, attempts } })).activeMatch;
  assert.deepEqual(plain(read(match.attempts)), match);
  for (const invalid of [undefined, [true], [true, true, true], ["no", false, true]]) {
    const restored = read(invalid);
    assert.equal(restored.attempts, undefined);
    assert.equal(restored.goals, 2);
  }
});

test("full app checkpoint preserves Unicode reading, speech, columns, tables, and number lines", () => {
  const { api } = setup();
  const questions = [
    checkpointQuestion({ category: "czech", topic: "cz3-reading", topicTitle: "\u010cten\u00ed",
      question: "Co \u010detl Vojta?", options: ["kn\u00ed\u017eku", "mapu", "dopis"], correctAnswer: "kn\u00ed\u017eku",
      passage: "Vojta \u010detl kn\u00ed\u017eku. Lami \u0159ekl: \u201eP\u0159e\u010dti je\u0161t\u011b kousek.\u201c",
      explanation: "V p\u0159\u00edb\u011bhu \u010detl kn\u00ed\u017eku." }),
    checkpointQuestion({ category: "subtraction", question: "532 \u2212 218 = ?", options: [314, 316, 320],
      correctAnswer: 314, column: { a: 532, b: 218, operator: "\u2212" } }),
    checkpointQuestion({ table: { headers: ["Zbo\u017e\u00ed", "Cena"], rows: [["Se\u0161it", "20 K\u010d"], ["Tu\u017eka", "8 K\u010d"]] } }),
    checkpointQuestion({ category: "numbers", numberLine: [0, "?", 20, 30, 40] }),
    checkpointQuestion({ category: "english", topic: "en3-listening", topicTitle: "English",
      question: "What is this?", options: ["a book", "a pen", "a ball"], correctAnswer: "a book",
      speak: "This is a book.", language: "en-GB" })
  ];
  const match = checkpoint({ mode: "mix", selectedKeeper: "max", currentRound: 1, questions,
    selectedAnswer: "316", isLocked: true, score: 110, goals: 1, correct: 1, wrong: 1,
    bestStreak: 1, feedback: { type: "encouragement", title: "Nevad\u00ed!", message: "Zkus to p\u0159\u00ed\u0161t\u011b." },
    commentary: "Lami ti kryje z\u00e1da.", phase: "shooting", shot: "save-shot",
    specialMode: "daily", challengeKey: "2026-11-03:3", focusSkill: "reading" });
  const parsed = api.parseBackup(envelope({ version: 2, activeMatch: match }));
  assert.deepEqual(plain(parsed.activeMatch), match);
  assert.equal(api.save(parsed), true);
  assert.deepEqual(plain(api.load().activeMatch), match);
  const resumed = { ...match, phase: "resolved", shot: "" };
  assert.deepEqual(plain(api.parseBackup(envelope({ version: 2, activeMatch: resumed })).activeMatch), resumed);
  assert.equal(parsed.activeMatch.challengeKey, "2026-11-03:3");
});

test("activeMatch strips unknown fields instead of trusting arbitrary nested payloads", () => {
  const { api } = setup();
  const expected = answeredCheckpoint();
  const unknown = { injected: { deeply: { nested: [1, 2, 3] } } };
  const match = answeredCheckpoint({ screen: "end", progress: unknown, unknown,
    feedback: { ...expected.feedback, html: "<script>bad()</script>" },
    questions: expected.questions.map((item) => ({ ...item, unknown, onClick: "bad()" })) });
  match.unknown = match;
  assert.equal(api.save({ version: 2, activeMatch: match }), true);
  assert.deepEqual(plain(api.load().activeMatch), expected);
  const absentOptional = checkpoint();
  for (const key of ["focusSkill", "specialMode", "challengeKey", "commentary"]) delete absentOptional[key];
  assert.deepEqual(plain(api.parseBackup(envelope({ version: 2, activeMatch: absentOptional })).activeMatch),
    checkpoint({ commentary: "" }));
});

test("activeMatch rejects malformed required fields, enum values, and counters", () => {
  const { api } = setup();
  const invalidFields = {
    mode: ["unknown", {}, "<script>"], grade: [1, 4, "3"], topic: [null, {}, "", "x".repeat(201)],
    difficulty: ["impossible", {}], matchLength: [0, 11, "5", 1.5],
    currentRound: [-1, 5, 0.5, "0"], questions: [null, {}, [], ["bad"]],
    selectedKeeper: ["unknown", {}, "toString"], selectedAnswer: [[], {}, false],
    isLocked: [0, "false", null], phase: ["end", {}, "<script>"], shot: ["boom", {}],
    focusSkill: [{}, 3, "x".repeat(201)], specialMode: [[], false], challengeKey: [{}, "x".repeat(201)],
    commentary: [null, {}, "x".repeat(2049)]
  };
  for (const [field, values] of Object.entries(invalidFields)) {
    for (const value of values) {
      assert.equal(api.parseBackup(envelope({ version: 2, activeMatch: checkpoint({ [field]: value }) })).activeMatch,
        null, `${field}: ${JSON.stringify(value)}`);
    }
  }
  for (const field of ["score", "goals", "correct", "wrong", "streak", "bestStreak"]) {
    for (const value of [-1, 1.5, "0", null, Infinity, NaN]) {
      assert.equal(api.save({ version: 2, activeMatch: checkpoint({ [field]: value }) }), true);
      assert.equal(api.load().activeMatch, null, `${field}: ${String(value)}`);
    }
  }
});

test("activeMatch rejects inconsistent rounds, locked answers, feedback, phases, and shots", () => {
  const { api } = setup();
  const invalid = [checkpoint({ selectedAnswer: 2 }), checkpoint({ phase: "resolved" }),
    checkpoint({ shot: "goal-shot" }), checkpoint({ feedback: { type: "success", title: "Goal", message: "OK" } }),
    checkpoint({ currentRound: 1 }), checkpoint({ correct: 1, goals: 1 }),
    answeredCheckpoint({ feedback: null }), answeredCheckpoint({ selectedAnswer: null }),
    answeredCheckpoint({ selectedAnswer: 999 }), answeredCheckpoint({ phase: "ready" }),
    answeredCheckpoint({ goals: 0 }), answeredCheckpoint({ correct: 2, goals: 2 }),
    answeredCheckpoint({ bestStreak: 0 }), answeredCheckpoint({ streak: 2, bestStreak: 2 }),
    answeredCheckpoint({ shot: "save-shot" }),
    answeredCheckpoint({ selectedAnswer: 1 }),
    answeredCheckpoint({ feedback: { type: "encouragement", title: "No", message: "Wrong" } }),
    answeredCheckpoint({ feedback: { type: "<script>", title: "Goal", message: "OK" } }),
    answeredCheckpoint({ feedback: { type: "success", title: {}, message: "OK" } }),
    answeredCheckpoint({ feedback: { type: "success", title: "Goal", message: [] } }),
    answeredCheckpoint({ selectedAnswer: 1, correct: 0, goals: 0, wrong: 1, streak: 1,
      feedback: { type: "encouragement", title: "No", message: "Wrong" }, shot: "save-shot" })];
  for (const match of invalid) {
    assert.equal(api.parseBackup(envelope({ version: 2, activeMatch: match })).activeMatch, null);
  }
  const readyNext = checkpoint({ currentRound: 1, correct: 1, goals: 1, score: 100, streak: 1, bestStreak: 1 });
  assert.deepEqual(plain(api.parseBackup(envelope({ version: 2, activeMatch: readyNext })).activeMatch), readyNext);
});

test("checkpoint questions reject malformed options, ambiguous answers, and unsafe metadata shapes", () => {
  const { api } = setup();
  const invalid = [null, "bad", checkpointQuestion({ question: {} }), checkpointQuestion({ question: "" }),
    checkpointQuestion({ question: "x".repeat(2049) }), checkpointQuestion({ explanation: [] }),
    checkpointQuestion({ options: [2] }), checkpointQuestion({ options: [1, 2, 3, 4, 5] }),
    checkpointQuestion({ options: [2, {}] }), checkpointQuestion({ options: [2, null] }),
    checkpointQuestion({ options: [2, -1] }), checkpointQuestion({ options: [2, 1.5] }),
    checkpointQuestion({ options: [2, true] }), checkpointQuestion({ options: [2, "x".repeat(2049)] }),
    checkpointQuestion({ correctAnswer: 9 }), checkpointQuestion({ options: [2, "2", 3] }),
    checkpointQuestion({ correctAnswer: {} }), checkpointQuestion({ category: "unknown" }),
    checkpointQuestion({ grade: 2 }), checkpointQuestion({ topic: {} }), checkpointQuestion({ topicTitle: [] }),
    checkpointQuestion({ difficulty: "impossible" }), checkpointQuestion({ passage: {} }),
    checkpointQuestion({ passage: "x".repeat(2049) }), checkpointQuestion({ speak: true }),
    checkpointQuestion({ language: [] }), checkpointQuestion({ language: "x".repeat(41) })];
  for (const item of invalid) {
    assert.equal(api.parseBackup(envelope({ version: 2,
      activeMatch: checkpoint({ matchLength: 1, questions: [item] }) })).activeMatch, null);
  }
});

test("question support has bounded typed columns, rectangular string tables, and scalar number lines", () => {
  const { api } = setup();
  const invalid = [
    { column: [] }, { column: { a: {}, b: 2, operator: "+" } },
    { column: { a: 1, b: -2, operator: "+" } }, { column: { a: 1, b: 2, operator: "<script>" } },
    { table: {} }, { table: { headers: [], rows: [] } },
    { table: { headers: ["A"], rows: [["A", "B"]] } },
    { table: { headers: ["A"], rows: [[{}]] } }, { table: { headers: [42], rows: [["B"]] } },
    { table: { headers: ["A"], rows: [["x".repeat(513)]] } },
    { table: { headers: ["A"], rows: Array.from({ length: 21 }, () => ["B"]) } },
    { table: { headers: Array(11).fill("A"), rows: [Array(11).fill("B")] } },
    { numberLine: {} }, { numberLine: [] }, { numberLine: [0, {}] }, { numberLine: [0, -1] },
    { numberLine: [0, null] }, { numberLine: [0, 0.5] }, { numberLine: Array(21).fill(0) }
  ];
  for (const extra of invalid) {
    const match = checkpoint({ matchLength: 1, questions: [checkpointQuestion(extra)] });
    assert.equal(api.parseBackup(envelope({ version: 2, activeMatch: match })).activeMatch, null);
  }
  const match = checkpoint({ matchLength: 1, questions: [checkpointQuestion({
    column: { a: 10, b: 2, operator: "+", ignored: [] },
    table: { headers: ["A"], rows: [["B"]], ignored: {} }, numberLine: [0, "?", 2]
  })] });
  const parsed = api.parseBackup(envelope({ version: 2, activeMatch: match })).activeMatch;
  assert.deepEqual(plain(parsed.questions[0].column), { a: 10, b: 2, operator: "+" });
  assert.deepEqual(plain(parsed.questions[0].table), { headers: ["A"], rows: [["B"]] });
});

test("all supported match modes, keepers, difficulties, and both grades remain resumable", () => {
  const { api } = setup();
  for (const mode of ["math", "numbers", "addition", "subtraction", "multiplication", "wordProblems",
    "geometry", "english", "czech", "science", "music", "art", "sport", "crafts", "digital", "mix"]) {
    for (const grade of [2, 3]) {
      const match = checkpoint({ mode, grade, matchLength: 1,
        questions: [checkpointQuestion({ grade, category: mode })] });
      assert.deepEqual(plain(api.parseBackup(envelope({ version: 2, activeMatch: match })).activeMatch), match);
    }
  }
  for (const selectedKeeper of ["kuba", "max", "viktor"]) {
    for (const difficulty of ["easy", "medium", "hard"]) {
      const match = answeredCheckpoint({ selectedKeeper, difficulty });
      assert.deepEqual(plain(api.parseBackup(envelope({ version: 2, activeMatch: match })).activeMatch), match);
    }
  }
});

test("legacy dailyChallenge is preserved and completed grade-specific keys migrate to the map", () => {
  for (const grade of [2, 3]) {
    const dailyChallenge = { key: `2026-11-03:${grade}`, done: true, stars: 3 };
    const { api } = setup(JSON.stringify({ ...legacy, dailyChallenge }));
    const value = api.load();
    assert.deepEqual(plain(value.dailyChallenge), dailyChallenge);
    assert.deepEqual(plain(value.dailyCompletions), { [dailyChallenge.key]: true });
    assert.equal(value.totalGoals, legacy.totalGoals);
    assert.equal(value.academy.matches, 0);
  }
  const { api } = setup(JSON.stringify(legacy));
  assert.deepEqual(plain(api.load().dailyChallenge), legacy.dailyChallenge);
  assert.deepEqual(plain(api.load().dailyCompletions), {});
});

test("dailyCompletions accepts only true entries for valid dates and grades 2 or 3", () => {
  const { api } = setup();
  const value = api.parseBackup(envelope({ version: 2, dailyCompletions: {
    "2026-11-03:2": true, "2026-11-03:3": true, "2024-02-29:3": true,
    "2026-02-30:2": true, "2025-02-29:3": true, "2026-11-03:1": true,
    "2026-11-03:4": true, "2026-11-03": true, bad: true,
    "2026-11-02:2": false, "2026-11-02:3": "true", "2026-11-01:3": {}
  }, dailyChallenge: { key: "2026-10-31:3", done: false, stars: 1 } }));
  assert.deepEqual(plain(value.dailyCompletions), {
    "2026-11-03:2": true, "2026-11-03:3": true, "2024-02-29:3": true
  });
  assert.equal(api.save(value), true);
  assert.deepEqual(plain(api.load().dailyCompletions), plain(value.dailyCompletions));
});

test("daily completion imports union both grades and remain idempotent without awarding counters", () => {
  const { api } = setup();
  const current = { version: 2, xp: 20, totalGoals: 5, dailyCompletions: { "2026-11-03:2": true },
    dailyChallenge: { key: "2026-11-02:3", done: true, stars: 2 } };
  const imported = { version: 2, xp: 10, totalGoals: 3, dailyCompletions: { "2026-11-03:3": true },
    dailyChallenge: { key: "2026-11-01:2", done: true, stars: 3 } };
  const result = api.merge(current, imported);
  assert.deepEqual(plain(result.dailyCompletions), { "2026-11-03:2": true, "2026-11-02:3": true,
    "2026-11-03:3": true, "2026-11-01:2": true });
  assert.equal(result.xp, 20);
  assert.equal(result.totalGoals, 5);
  assert.deepEqual(plain(result.rewards), []);
  assert.deepEqual(plain(api.merge(result, imported)), plain(result));
  assert.equal(api.save(result), true);
  assert.deepEqual(plain(api.load()), plain(result));
});

test("prototype pollution keys are stripped from imported nested records", () => {
  const { api } = setup();
  const parsed = api.parseBackup('{"format":"lami-backup","version":2,"progress":{"version":2,' +
    '"skills":{"__proto__":{"polluted":true},"constructor":{"prototype":{"polluted":true}},' +
    '"legacy":{"correct":3,"total":5}},"championships":{"old":{"played":2}}}}');
  const value = plain(api.merge({}, parsed));
  assert.deepEqual(value.skills, { legacy: { correct: 3, total: 5 } });
  assert.deepEqual(value.championships, { old: { bestStars: 0, played: 2 } });
  assert.equal({}.polluted, undefined);
});
