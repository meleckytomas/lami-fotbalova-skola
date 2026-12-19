(function () {
  "use strict";

  const KEY = "lami-progress";
  const BACKUP_KEY = "lami-progress-before-academy";
  const MAX_BYTES = 2 * 1024 * 1024;
  const MAX_IDS = 4096;
  const MODES = new Set(["math", "numbers", "addition", "subtraction", "multiplication",
    "wordProblems", "geometry", "english", "czech", "science", "music", "art", "sport",
    "crafts", "digital", "mix"]);
  const DIFFICULTIES = new Set(["easy", "medium", "hard"]);
  const COUNTERS = ["xp", "totalStars", "totalGoals", "bestStreak", "englishMatches", "czechMatches"];
  const COUNTER_FIELDS = new Set(COUNTERS.concat([
    "correct", "total", "bestStars", "played", "completed", "goals", "stars", "matches",
    "activities", "attempts", "wrong", "count", "score", "streak", "bestScore", "wins"
  ]));
  const unsafeKey = (key) => ["__proto__", "constructor", "prototype"].includes(key);
  const record = (value) => value !== null && typeof value === "object" &&
    Object.prototype.toString.call(value) === "[object Object]";
  const count = (value) => typeof value === "number" && Number.isFinite(value) &&
    Number.isInteger(value) && value >= 0 ? value : 0;
  const string = (value, fallback = "", limit = 200) =>
    typeof value === "string" && value.length > 0 && value.length <= limit ? value : fallback;
  const text = (value, limit = 2048) => typeof value === "string" && value.length <= limit;
  const counter = (value) => typeof value === "number" && count(value) === value;
  const scalar = (value, limit = 2048) => counter(value) || (text(value, limit) && value.length > 0);
  const sameAnswer = (a, b) => String(a) === String(b);

  function strings(value, limit, itemLimit = 200) {
    if (!Array.isArray(value)) return [];
    const result = new Set();
    for (const item of value.slice(0, MAX_IDS * 2)) {
      if (string(item, "", itemLimit)) result.add(item);
      if (result.size === limit) break;
    }
    return [...result];
  }

  // Bound all nested data, including fields belonging to future app versions.
  function scrub(value, depth = 0, budget = { left: 20000 }) {
    if (--budget.left < 0 || depth > 6) return undefined;
    if (value === null || typeof value === "boolean") return value;
    if (typeof value === "number") return count(value);
    if (typeof value === "string") return value.length <= 2048 ? value : undefined;
    if (Array.isArray(value)) {
      return value.slice(0, 80).map((item) => scrub(item, depth + 1, budget))
        .filter((item) => item !== undefined);
    }
    if (!record(value)) return undefined;
    const result = {};
    for (const key of Object.keys(value).slice(0, 1024)) {
      if (unsafeKey(key) || key.length > 200) continue;
      const item = COUNTER_FIELDS.has(key) ? count(value[key]) : scrub(value[key], depth + 1, budget);
      if (item !== undefined) result[key] = item;
    }
    return result;
  }

  function stats(value) {
    return record(value) ? scrub(value) : {};
  }

  function statMap(value, championship = false) {
    const result = {};
    if (!record(value)) return result;
    for (const key of Object.keys(value).slice(0, 1024)) {
      if (unsafeKey(key) || key.length > 200 || !record(value[key])) continue;
      const item = value[key];
      if (championship) {
        result[key] = { bestStars: Math.min(3, count(item.bestStars)), played: count(item.played) };
      } else {
        const total = count(item.total);
        result[key] = { correct: Math.min(total, count(item.correct)), total };
      }
    }
    return result;
  }

  function maximum(current, imported) {
    if (typeof current === "number" && typeof imported === "number") return Math.max(current, imported);
    if (typeof current === "boolean" && typeof imported === "boolean") return current || imported;
    if (record(current) && record(imported)) {
      const result = { ...current };
      for (const key of Object.keys(imported)) {
        if (unsafeKey(key)) continue;
        result[key] = Object.prototype.hasOwnProperty.call(current, key)
          ? maximum(current[key], imported[key]) : imported[key];
      }
      return result;
    }
    return current === undefined || current === null ? imported : current;
  }

  function isoDate(value) {
    const text = string(value);
    if (!/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2}))?$/.test(text)) return null;
    const timestamp = Date.parse(text);
    const day = Date.parse(`${text.slice(0, 10)}T00:00:00.000Z`);
    if (!Number.isFinite(timestamp) || !Number.isFinite(day) ||
        new Date(day).toISOString().slice(0, 10) !== text.slice(0, 10)) return null;
    return new Date(timestamp).toISOString();
  }

  function history(value) {
    if (!Array.isArray(value)) return [];
    const byId = new Map();
    for (const item of value.slice(-2000)) {
      if (!record(item) || !string(item.id)) continue;
      const date = isoDate(item.date);
      if (!date) continue;
      const length = Math.max(1, Math.min(10, count(item.length)));
      const cleaned = {
        id: item.id, date, grade: item.grade === 2 ? 2 : 3,
        mode: string(item.mode), topic: string(item.topic), topicTitle: string(item.topicTitle, "", 2048),
        goals: Math.min(length, count(item.goals)), length,
        stars: Math.min(3, count(item.stars)), score: count(item.score)
      };
      byId.set(item.id, maximum(byId.get(item.id), cleaned));
    }
    return [...byId.values()].slice(-100);
  }

  function question(value, grade) {
    if (!record(value) || !string(value.question, "", 2048) || !text(value.explanation) ||
        !MODES.has(value.category) || value.grade !== grade || !string(value.topic) ||
        !string(value.topicTitle, "", 2048) || !Array.isArray(value.options) ||
        value.options.length < 2 || value.options.length > 4 || !value.options.every((item) => scalar(item)) ||
        !scalar(value.correctAnswer) ||
        value.options.filter((option) => sameAnswer(option, value.correctAnswer)).length !== 1) return null;
    const result = {
      question: value.question, explanation: value.explanation, category: value.category,
      grade: value.grade, topic: value.topic, topicTitle: value.topicTitle,
      options: [...value.options], correctAnswer: value.correctAnswer
    };
    if (value.difficulty !== undefined) {
      if (!DIFFICULTIES.has(value.difficulty)) return null;
      result.difficulty = value.difficulty;
    }
    for (const field of ["passage", "speak", "language"]) {
      if (value[field] === undefined) continue;
      if (!text(value[field], field === "language" ? 40 : 2048)) return null;
      result[field] = value[field];
    }
    if (value.column !== undefined) {
      const column = value.column;
      if (!record(column) || !counter(column.a) || !counter(column.b) ||
          !["+", "-", "\u2212", "*", "\u00d7", "/", "\u00f7"].includes(column.operator)) return null;
      result.column = { a: column.a, b: column.b, operator: column.operator };
    }
    if (value.table !== undefined) {
      const table = value.table;
      if (!record(table) || !Array.isArray(table.headers) || table.headers.length < 1 ||
          table.headers.length > 10 || !table.headers.every((cell) => text(cell, 512)) ||
          !Array.isArray(table.rows) || table.rows.length < 1 || table.rows.length > 20 ||
          !table.rows.every((row) => Array.isArray(row) && row.length === table.headers.length &&
            row.every((cell) => text(cell, 512)))) return null;
      result.table = { headers: [...table.headers], rows: table.rows.map((row) => [...row]) };
    }
    if (value.numberLine !== undefined) {
      if (!Array.isArray(value.numberLine) || value.numberLine.length < 1 ||
          value.numberLine.length > 20 || !value.numberLine.every((item) => scalar(item, 200))) return null;
      result.numberLine = [...value.numberLine];
    }
    return result;
  }

  function activeMatch(value) {
    if (!record(value) || !MODES.has(value.mode) || ![2, 3].includes(value.grade) ||
        !string(value.topic) || !DIFFICULTIES.has(value.difficulty) ||
        !counter(value.matchLength) || value.matchLength < 1 || value.matchLength > 10 ||
        !Array.isArray(value.questions) || value.questions.length !== value.matchLength ||
        !counter(value.currentRound) || value.currentRound >= value.matchLength ||
        !["kuba", "max", "viktor"].includes(value.selectedKeeper) || typeof value.isLocked !== "boolean" ||
        !["ready", "shooting", "resolved"].includes(value.phase) ||
        !["", "goal-shot", "save-shot"].includes(value.shot)) return null;
    const counters = ["score", "goals", "correct", "wrong", "streak", "bestStreak"];
    if (!counters.every((key) => counter(value[key])) || value.goals !== value.correct ||
        value.correct + value.wrong !== value.currentRound + Number(value.isLocked) ||
        value.streak > value.bestStreak || value.bestStreak > value.correct) return null;
    const questions = value.questions.map((item) => question(item, value.grade));
    if (questions.some((item) => item === null)) return null;
    let feedback = null;
    if (value.isLocked) {
      const current = questions[value.currentRound];
      if (value.phase === "ready" || !scalar(value.selectedAnswer) ||
          !current.options.some((option) => sameAnswer(option, value.selectedAnswer)) ||
          !record(value.feedback) || !["success", "encouragement"].includes(value.feedback.type) ||
          !string(value.feedback.title) || !text(value.feedback.message)) return null;
      const correct = sameAnswer(value.selectedAnswer, current.correctAnswer);
      if ((value.feedback.type === "success") !== correct || (correct && value.correct === 0) ||
          (!correct && (value.wrong === 0 || value.streak !== 0)) ||
          (value.shot !== "" && value.shot !== (correct ? "goal-shot" : "save-shot"))) return null;
      feedback = { type: value.feedback.type, title: value.feedback.title, message: value.feedback.message };
    } else if (value.phase !== "ready" || value.selectedAnswer !== null ||
        value.feedback !== null || value.shot !== "") return null;
    const result = {
      mode: value.mode, grade: value.grade, topic: value.topic, difficulty: value.difficulty,
      matchLength: value.matchLength, currentRound: value.currentRound, questions,
      selectedKeeper: value.selectedKeeper, selectedAnswer: value.selectedAnswer,
      isLocked: value.isLocked, phase: value.phase, shot: value.shot, feedback
    };
    for (const key of counters) result[key] = value[key];
    // Older matches only stored totals. Keep their unknown shots neutral.
    const attempts = value.attempts;
    if (Array.isArray(attempts) && attempts.length === value.correct + value.wrong &&
        attempts.every((shot) => shot === null || typeof shot === "boolean") &&
        attempts.filter((shot) => shot === true).length <= value.correct &&
        attempts.filter((shot) => shot === false).length <= value.wrong) {
      result.attempts = attempts.slice();
    }
    for (const key of ["focusSkill", "specialMode", "challengeKey"]) {
      if (value[key] !== undefined && value[key] !== null && !string(value[key])) return null;
      result[key] = value[key] === undefined ? null : value[key];
    }
    if (value.commentary !== undefined && !text(value.commentary)) return null;
    result.commentary = value.commentary === undefined ? "" : value.commentary;
    return result;
  }

  function dailyCompletions(value, challenge) {
    const result = {};
    const validKey = (key) => /^\d{4}-\d{2}-\d{2}:[23]$/.test(key) && isoDate(key.slice(0, 10)) !== null;
    if (record(value)) {
      for (const key of Object.keys(value).slice(0, MAX_IDS)) {
        if (validKey(key) && value[key] === true) result[key] = true;
      }
    }
    if (challenge && challenge.done === true && validKey(challenge.key)) result[challenge.key] = true;
    return result;
  }

  function normalize(value) {
    const source = record(value) ? value : {};
    const modern = source.version === 2;
    const academy = modern && record(source.academy) ? source.academy : {};
    const weekly = record(source.weeklyCup) ? source.weeklyCup : {};
    const settings = modern && record(source.settings) ? source.settings : {};
    const result = { version: 2 };
    for (const key of COUNTERS) result[key] = count(source[key]);
    Object.assign(result, {
      rewards: strings(source.rewards, MAX_IDS),
      selectedShirt: string(source.selectedShirt, "academy-shirt"),
      selectedCelebration: string(source.selectedCelebration, "jump"),
      dailyChallenge: record(source.dailyChallenge) && string(source.dailyChallenge.key) ? {
        key: source.dailyChallenge.key,
        done: source.dailyChallenge.done === true,
        stars: count(source.dailyChallenge.stars)
      } : null,
      weeklyCup: { week: string(weekly.week), completed: count(weekly.completed) },
      championships: statMap(source.championships, true),
      skills: statMap(source.skills),
      grade: modern && (source.grade === 2 || source.grade === 3)
        ? source.grade : 3,
      topicStats: modern ? statMap(source.topicStats) : {},
      gradeSkills: modern ? statMap(source.gradeSkills) : {},
      recentQuestions: modern ? strings(source.recentQuestions, MAX_IDS, 2048).slice(-80) : [],
      history: modern ? history(source.history) : [],
      academy: {
        goals: count(academy.goals), stars: count(academy.stars), matches: count(academy.matches),
        activities: count(academy.activities), subjects: strings(academy.subjects, 100)
      },
      activityLog: modern ? stats(source.activityLog) : {},
      activeMatch: modern ? activeMatch(source.activeMatch) : null,
      selectedStadium: modern && Number.isInteger(source.selectedStadium) &&
        source.selectedStadium >= 0 && source.selectedStadium <= 50 ? source.selectedStadium : null,
      settings: { sound: settings.sound === true, reducedMotion: settings.reducedMotion === true }
    });
    result.dailyCompletions = dailyCompletions(source.dailyCompletions, result.dailyChallenge);
    return result;
  }

  function backup(storage, raw) {
    if (raw !== null && storage.getItem(BACKUP_KEY) === null) storage.setItem(BACKUP_KEY, raw);
  }

  function load() {
    let raw;
    let storage;
    try {
      storage = localStorage;
      raw = storage.getItem(KEY);
    } catch {
      return normalize(null);
    }
    let result;
    try {
      result = normalize(JSON.parse(raw));
    } catch {
      result = normalize(null);
    }
    try {
      if (raw !== null && raw !== JSON.stringify(result)) backup(storage, raw);
    } catch {
      // Storage may be read-only; loading existing progress must still work.
    }
    return result;
  }

  function save(progress) {
    try {
      const data = JSON.stringify(normalize(progress));
      const storage = localStorage;
      backup(storage, storage.getItem(KEY));
      storage.setItem(KEY, data);
      return true;
    } catch {
      return false;
    }
  }

  function merge(current, imported) {
    const left = normalize(current);
    const right = normalize(imported);
    const result = { ...left };
    for (const key of COUNTERS) result[key] = Math.max(left[key], right[key]);
    result.rewards = strings(left.rewards.concat(right.rewards), MAX_IDS);
    for (const key of ["championships", "skills", "topicStats", "gradeSkills"]) {
      result[key] = statMap(maximum(left[key], right[key]), key === "championships");
    }
    result.activityLog = stats(maximum(left.activityLog, right.activityLog));
    result.academy = maximum(left.academy, right.academy);
    result.academy.subjects = strings(left.academy.subjects.concat(right.academy.subjects), 100);
    result.history = history(left.history.concat(right.history));
    result.recentQuestions = strings(left.recentQuestions.concat(right.recentQuestions), MAX_IDS, 2048).slice(-80);
    result.weeklyCup = left.weeklyCup.week === right.weeklyCup.week
      ? maximum(left.weeklyCup, right.weeklyCup)
      : left.weeklyCup.week > right.weeklyCup.week ? left.weeklyCup : right.weeklyCup;
    const a = left.dailyChallenge;
    const b = right.dailyChallenge;
    result.dailyChallenge = a && b && a.key === b.key ? maximum(a, b)
      : !a ? b : !b || a.key > b.key ? a : b;
    result.dailyCompletions = dailyCompletions({ ...left.dailyCompletions, ...right.dailyCompletions }, result.dailyChallenge);
    // Imports never resume a backed-up match or trigger reward calculations.
    return result;
  }

  function parseBackup(text) {
    const tooLarge = () => new Error("Z\u00e1loha je p\u0159\u00edli\u0161 velk\u00e1. Maximum jsou 2 MB.");
    if (typeof text !== "string") throw new Error("Z\u00e1loha mus\u00ed b\u00fdt text ve form\u00e1tu JSON.");
    if (text.length > MAX_BYTES) throw tooLarge();
    let bytes = 0;
    for (let i = 0; i < text.length; i += 1) {
      const code = text.charCodeAt(i);
      if (code < 128) bytes += 1;
      else if (code < 2048) bytes += 2;
      else if (code >= 0xd800 && code <= 0xdbff && text.charCodeAt(i + 1) >= 0xdc00 &&
          text.charCodeAt(i + 1) <= 0xdfff) { bytes += 4; i += 1; }
      else bytes += 3;
      if (bytes > MAX_BYTES) throw tooLarge();
    }
    let envelope;
    try {
      envelope = JSON.parse(text);
    } catch {
      throw new Error("Z\u00e1loha nen\u00ed platn\u00fd JSON.");
    }
    if (!record(envelope) || envelope.format !== "lami-backup" || envelope.version !== 2 ||
        !record(envelope.progress)) {
      throw new Error("Neplatn\u00e1 z\u00e1loha. Vyber soubor lami-backup verze 2.");
    }
    return normalize(envelope.progress);
  }

  window.LamiStorage = { load, save, merge, parseBackup };
}());
