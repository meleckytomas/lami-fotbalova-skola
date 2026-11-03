const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const context = vm.createContext({ window: {} });
for (const file of ['curriculum-language.js', 'curriculum-world.js', 'curriculum.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), context);
}
const curriculum = context.window.LamiCurriculum;

test('every topic has a stable unique ID, grade and useful content', () => {
  const ids = new Set();
  for (const topic of curriculum.topics) {
    assert(!ids.has(topic.id), `Duplicate topic: ${topic.id}`);
    ids.add(topic.id);
    assert([2, 3].includes(topic.grade), topic.id);
    assert(topic.title && topic.mode);
    assert(topic.generate || topic.questions.length >= 6, topic.id);
    if (topic.questions) {
      const keys = topic.questions.map((q) => `${q.passage || ''}:${q.question}`);
      assert.equal(new Set(keys).size, keys.length, `Duplicate question in ${topic.id}`);
    }
  }
});

test('all supplied and generated questions have distinct options and one correct answer', () => {
  for (const topic of curriculum.topics) {
    const samples = topic.generate
      ? ['easy', 'medium', 'hard'].flatMap((level) => Array.from({ length: 150 }, () => curriculum.generate(topic, level)))
      : topic.questions;
    for (const q of samples) {
      assert(q.question && q.explanation, topic.id);
      assert(q.options.length >= 2 && q.options.length <= 4, `${topic.id}: ${q.question}`);
      assert.equal(new Set(q.options.map(String)).size, q.options.length, `${topic.id}: duplicate answers: ${q.question}`);
      assert.equal(q.options.filter((v) => String(v) === String(q.correctAnswer)).length, 1, `${topic.id}: ${q.question}`);
    }
  }
});

test('both grades cover all eight school subjects plus optional digital practice', () => {
  for (const grade of [2, 3]) {
    for (const mode of ['addition', 'subtraction', 'multiplication', 'wordProblems', 'geometry', 'czech', 'english', 'science', 'music', 'art', 'sport', 'crafts', 'digital']) {
      assert(curriculum.topics.some((t) => t.grade === grade && t.mode === mode), `${grade}: ${mode}`);
    }
  }
});

test('generated arithmetic is independently correct', () => {
  const evaluate = (expression) => {
    const safe = expression.replace(/×/g, '*').replace(/−/g, '-');
    assert(/^[\d+*()\-\s]+$/.test(safe));
    return vm.runInNewContext(safe);
  };
  for (const topic of curriculum.topics.filter((t) => t.generate)) {
    for (let i = 0; i < 60; i++) {
      const q = curriculum.generate(topic, 'hard');
      if (/^[\d\s×+−()]+ = \?$/.test(q.question)) assert.equal(q.correctAnswer, evaluate(q.question.split(' = ')[0]), topic.id);
      const division = q.question.match(/^(\d+) : (\d+) = \?$/);
      if (division) {
        const a = Number(division[1]), b = Number(division[2]);
        if (typeof q.correctAnswer === 'number') assert.equal(q.correctAnswer, a / b);
        else assert.equal(q.correctAnswer, `${Math.floor(a / b)}, zbytek ${a % b}`);
      }
    }
  }
});

test('creative subjects include hands-on practice', () => {
  for (const topic of curriculum.topics.filter((t) => ['art', 'music', 'sport', 'crafts'].includes(t.mode))) {
    assert(topic.activity?.title && topic.activity?.text, topic.id);
  }
});

test('place-value decomposition stays correct at grade boundaries', () => {
  for (const grade of [2, 3]) {
    const topic = curriculum.topics.find((t) => t.id === `m${grade}-place`);
    for (let i = 0; i < 1000; i++) {
      const q = curriculum.generate(topic, 'hard');
      if (q.question.includes('Jaké je to číslo?')) {
        const matches = [...q.explanation.matchAll(/\d+/g)].map((m) => Number(m[0]));
        assert.equal(matches.slice(0,-1).reduce((sum,n) => sum+n,0), q.correctAnswer);
        assert(q.correctAnswer <= (grade === 2 ? 100 : 1000));
      }
    }
  }
});
