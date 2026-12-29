import test from 'node:test';
import assert from 'node:assert/strict';
import { quizzes, gradeQuiz } from '../assets/quiz.mjs';

test('every lab has three questions with explanations and valid answers', () => {
  for (const [id, bank] of Object.entries(quizzes)) {
    assert.equal(bank.length, 3, id);
    assert.ok(bank.every(q => q.explanation && q.choices[q.answer]));
    assert.equal(gradeQuiz(id, bank.map(q => q.answer)).score, 3);
    assert.equal(gradeQuiz(id, bank.map(q => (q.answer + 1) % q.choices.length)).score, 0);
  }
});
test('grading rejects incomplete and malformed attempts', () => {
  for (const answers of [[], [null, 0, 0], [0, 0, 9], ['0', 0, 0], [0, 0, 0, 0]]) assert.throws(() => gradeQuiz('headers', answers));
  assert.throws(() => gradeQuiz('missing', [0, 0, 0]));
});
