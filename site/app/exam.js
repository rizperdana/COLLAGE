// COLLAGE — pure exam session transitions, grading and result summary.
// No DOM, no storage, no clock: every function takes `now` explicitly and
// returns a new session (never mutates its argument).
import { normalizeNumeric, validateResponse, ValidationError } from './validate.js';
import { evaluateIntegrity, appendViolation, hasTooFastAnswers, isIntegrityType } from './integrity.js';

export class ExamValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ExamValidationError';
  }
}

function fail(message) {
  throw new ExamValidationError(message);
}

function isObj(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function cloneAnswers(answers) {
  return { ...answers };
}

function cloneSession(session, changes) {
  return {
    ...session,
    ...changes,
    answers: changes.answers ? cloneAnswers(changes.answers) : cloneAnswers(session.answers),
    flaggedIds: changes.flaggedIds ? changes.flaggedIds.slice() : session.flaggedIds.slice(),
    checkedIds: changes.checkedIds ? changes.checkedIds.slice() : session.checkedIds.slice(),
    elapsedByQuestion: changes.elapsedByQuestion ? { ...changes.elapsedByQuestion } : { ...session.elapsedByQuestion }
  };
}

function blockIdOfQuestion(questionId) {
  const local = String(questionId).split('/').pop();
  const match = /^mock-0[12]-(.+)-[0-9]{2}$/.exec(local);
  return match ? match[1] : null;
}

// Distinct consecutive blocks in question order, for mock sessions.
export function sessionBlocks(session) {
  const blocks = [];
  let current = null;
  session.questionIds.forEach((qid, index) => {
    const blockId = blockIdOfQuestion(qid);
    if (blockId === null) fail('Mock session contains a non-mock question id');
    if (!current || current.blockId !== blockId) {
      current = { blockId, start: index, end: index };
      blocks.push(current);
    } else {
      current.end = index;
    }
  });
  return blocks;
}

function currentBlockRange(session) {
  if (session.mode !== 'mock') return { start: 0, end: session.questionIds.length - 1 };
  const blocks = sessionBlocks(session);
  const block = blocks[session.blockIndex];
  if (!block) fail('Session block index is out of range');
  return block;
}

function validateDate(now) {
  if (typeof now !== 'number' || !Number.isFinite(now) || now < 0) fail('now must be a finite nonnegative number');
}

function validateGenericResponseShape(response) {
  if (response === undefined || response === null) return;
  if (!isObj(response)) fail('Response must be an object');
  if (response.type === 'single') {
    if (typeof response.optionId !== 'string') fail('Single response needs optionId');
  } else if (response.type === 'complex') {
    if (!Array.isArray(response.values)) fail('Complex response needs values array');
    for (const item of response.values) {
      if (!isObj(item) || typeof item.statementId !== 'string' || typeof item.value !== 'boolean') fail('Complex response values are malformed');
    }
  } else if (response.type === 'numeric') {
    if (typeof response.value !== 'string' || response.value.length > 64) fail('Numeric response must be a bounded string');
  } else {
    fail('Unknown response type');
  }
}

export function createSession({ blueprint, packIds, questionIds, mode, now, id, ownerTabId }) {
  if (!isObj(blueprint) || !Array.isArray(blueprint.blocks)) fail('blueprint is required');
  if (mode !== 'practice' && mode !== 'mock') fail('mode must be practice or mock');
  validateDate(now);
  if (typeof id !== 'string' || id.length === 0 || id.length > 200) fail('id is required');
  if (typeof ownerTabId !== 'string' || ownerTabId.length === 0 || ownerTabId.length > 200) fail('ownerTabId is required');
  if (!Array.isArray(packIds) || packIds.length === 0 || packIds.length > 100) fail('packIds are required');
  if (!Array.isArray(questionIds) || questionIds.length === 0 || questionIds.length > 2000) fail('questionIds are required');
  if (new Set(questionIds).size !== questionIds.length) fail('questionIds must be unique');
  for (const qid of questionIds) if (typeof qid !== 'string' || qid.length === 0) fail('questionIds must be strings');

  const base = {
    id,
    examKey: blueprint.examKey,
    contentVersion: blueprint.contentVersion,
    packIds: packIds.slice(),
    mode,
    questionIds: questionIds.slice(),
    blockIndex: 0,
    questionIndex: 0,
    answers: {},
    flaggedIds: [],
    checkedIds: [],
    elapsedByQuestion: {},
    startedAt: now,
    blockStartedAt: now,
    blockDeadlineAt: null,
    lastSeenAt: now,
    status: 'active',
    ownerTabId,
    revision: 0
  };

  if (mode === 'mock') {
    if (!blueprint.blocks[0] || typeof blueprint.blocks[0].durationSeconds !== 'number') fail('Blueprint block timing missing');
    base.blockDeadlineAt = now + blueprint.blocks[0].durationSeconds * 1000;
    base.integrity = { violations: [] };
    sessionBlocks(base);
    if (sessionBlocks(base).length !== blueprint.blocks.length) fail('Mock question ids do not cover the blueprint blocks');
  }
  return base;
}

export function recordViolation(session, type, now) {
  if (!isObj(session)) fail('session is required');
  validateDate(now);
  if (session.status !== 'active') fail('Session is not active');
  if (session.mode !== 'mock') fail('Integrity rules apply to tryout sessions only');
  if (!isIntegrityType(type)) fail('Unknown integrity violation type');
  const integrity = appendViolation(session.integrity, type, now);
  return cloneSession(session, {
    integrity,
    lastSeenAt: now,
    revision: session.revision + 1
  });
}

export function applyAnswer(session, questionId, response, now) {
  if (!isObj(session)) fail('session is required');
  validateDate(now);
  if (session.status !== 'active') fail('Session is not active');
  if (typeof questionId !== 'string' || !session.questionIds.includes(questionId)) fail('Question is not part of this session');
  if (session.questionIds[session.questionIndex] !== questionId) fail('Answers may only change for the visible question');
  if (session.mode === 'mock') {
    const range = currentBlockRange(session);
    const idx = session.questionIds.indexOf(questionId);
    if (idx < range.start || idx > range.end) fail('Question is outside the current block');
  } else if (session.checkedIds.includes(questionId)) {
    fail('This practice answer has been checked and is locked');
  }
  validateGenericResponseShape(response);
  if (response === undefined || response === null) fail('Response is required to answer');

  const delta = Math.max(0, now - session.lastSeenAt);
  const elapsed = { ...session.elapsedByQuestion };
  elapsed[questionId] = (elapsed[questionId] || 0) + delta;
  const answers = cloneAnswers(session.answers);
  answers[questionId] = response.type === 'complex'
    ? { type: 'complex', values: response.values.map((v) => ({ statementId: v.statementId, value: v.value })) }
    : response.type === 'numeric'
      ? { type: 'numeric', value: response.value }
      : { type: 'single', optionId: response.optionId };
  return cloneSession(session, {
    answers,
    elapsedByQuestion: elapsed,
    lastSeenAt: now,
    revision: session.revision + 1
  });
}

export function moveToQuestion(session, index, now) {
  if (!isObj(session)) fail('session is required');
  validateDate(now);
  if (session.status !== 'active') fail('Session is not active');
  if (!Number.isInteger(index) || index < 0 || index >= session.questionIds.length) fail('Question index out of range');
  if (session.mode === 'mock') {
    const range = currentBlockRange(session);
    if (index < range.start || index > range.end) fail('Question is outside the current block');
  }
  if (index === session.questionIndex) {
    return recordVisibleTime(session, now);
  }
  const previousId = session.questionIds[session.questionIndex];
  const delta = Math.max(0, now - session.lastSeenAt);
  const elapsed = { ...session.elapsedByQuestion };
  elapsed[previousId] = (elapsed[previousId] || 0) + delta;
  return cloneSession(session, {
    questionIndex: index,
    elapsedByQuestion: elapsed,
    lastSeenAt: now,
    revision: session.revision + 1
  });
}

export function recordVisibleTime(session, now) {
  if (!isObj(session)) fail('session is required');
  validateDate(now);
  if (session.status !== 'active') return session;
  const delta = Math.max(0, now - session.lastSeenAt);
  if (delta === 0) return session;
  const currentId = session.questionIds[session.questionIndex];
  const elapsed = { ...session.elapsedByQuestion };
  elapsed[currentId] = (elapsed[currentId] || 0) + delta;
  return cloneSession(session, {
    elapsedByQuestion: elapsed,
    lastSeenAt: now,
    revision: session.revision + 1
  });
}

export function markChecked(session, questionId) {
  if (!isObj(session)) fail('session is required');
  if (session.status !== 'active') fail('Session is not active');
  if (session.mode !== 'practice') fail('Only practice answers can be checked');
  if (!session.questionIds.includes(questionId)) fail('Question is not part of this session');
  if (session.checkedIds.includes(questionId)) return session;
  return cloneSession(session, {
    checkedIds: [...session.checkedIds, questionId],
    revision: session.revision + 1
  });
}

export function toggleFlag(session, questionId, now) {
  if (!isObj(session)) fail('session is required');
  validateDate(now);
  if (session.status !== 'active') fail('Session is not active');
  if (!session.questionIds.includes(questionId)) fail('Question is not part of this session');
  const has = session.flaggedIds.includes(questionId);
  const flaggedIds = has ? session.flaggedIds.filter((id) => id !== questionId) : [...session.flaggedIds, questionId];
  return cloneSession(session, {
    flaggedIds,
    lastSeenAt: now,
    revision: session.revision + 1
  });
}

export function advanceExpiredBlocks(session, blueprint, now) {
  if (!isObj(session)) fail('session is required');
  validateDate(now);
  if (session.mode !== 'mock' || session.status !== 'active') return session;
  if (session.blockDeadlineAt === null) return session;
  if (now < session.blockDeadlineAt) return session;
  if (!isObj(blueprint) || !Array.isArray(blueprint.blocks)) fail('blueprint is required');

  let blockIndex = session.blockIndex;
  let blockStartedAt = session.blockStartedAt;
  let blockDeadlineAt = session.blockDeadlineAt;
  let questionIndex = session.questionIndex;
  let completed = false;
  const blocks = blueprint.blocks;

  while (now >= blockDeadlineAt) {
    if (blockIndex >= blocks.length - 1) {
      completed = true;
      break;
    }
    const nextBlock = blocks[blockIndex + 1];
    if (!nextBlock || typeof nextBlock.durationSeconds !== 'number') fail('blueprint block timing missing');
    blockStartedAt = blockDeadlineAt;
    blockDeadlineAt = blockStartedAt + nextBlock.durationSeconds * 1000;
    blockIndex += 1;
    const ranges = sessionBlocks(session);
    const range = ranges[blockIndex];
    if (!range) fail('Session has no questions for the next block');
    questionIndex = range.start;
  }

  if (completed) {
    return cloneSession(session, {
      status: 'completed',
      lastSeenAt: now,
      revision: session.revision + 1
    });
  }
  return cloneSession(session, {
    blockIndex,
    questionIndex,
    blockStartedAt,
    blockDeadlineAt,
    lastSeenAt: now,
    revision: session.revision + 1
  });
}

export function finishBlock(session, blueprint, now) {
  if (!isObj(session)) fail('session is required');
  validateDate(now);
  if (session.mode !== 'mock') fail('Only mock sessions have timed blocks');
  if (session.status !== 'active') fail('Session is not active');
  if (!isObj(blueprint) || !Array.isArray(blueprint.blocks)) fail('blueprint is required');
  const blocks = blueprint.blocks;
  if (session.blockIndex >= blocks.length - 1) {
    return cloneSession(session, {
      status: 'completed',
      lastSeenAt: now,
      revision: session.revision + 1
    });
  }
  const nextBlock = blocks[session.blockIndex + 1];
  if (!nextBlock || typeof nextBlock.durationSeconds !== 'number') fail('blueprint block timing missing');
  const ranges = sessionBlocks(session);
  const range = ranges[session.blockIndex + 1];
  if (!range) fail('Session has no questions for the next block');
  return cloneSession(session, {
    blockIndex: session.blockIndex + 1,
    questionIndex: range.start,
    blockStartedAt: now,
    blockDeadlineAt: now + nextBlock.durationSeconds * 1000,
    lastSeenAt: now,
    revision: session.revision + 1
  });
}

export function gradeQuestion(question, response) {
  if (!isObj(question)) fail('question is required');
  try {
    validateResponse(question, response);
  } catch (err) {
    if (err instanceof ValidationError) throw new ExamValidationError(err.message);
    throw err;
  }
  if (response === undefined || response === null) return 'unanswered';
  if (question.type === 'single') {
    if (!response.optionId) return 'unanswered';
    return response.optionId === question.correctOptionId ? 'correct' : 'wrong';
  }
  if (question.type === 'complex') {
    const values = Array.isArray(response.values) ? response.values : [];
    const map = new Map();
    for (const item of values) map.set(item.statementId, item.value);
    if (map.size < question.statements.length) return 'unanswered';
    for (const statement of question.statements) {
      if (!map.has(statement.id)) return 'unanswered';
      if (map.get(statement.id) !== statement.correct) return 'wrong';
    }
    return 'correct';
  }
  if (question.type === 'numeric') {
    const raw = typeof response.value === 'string' ? response.value : '';
    if (raw.trim() === '') return 'unanswered';
    const normalized = normalizeNumeric(raw);
    if (normalized === null) return 'wrong';
    for (const accepted of question.acceptedAnswers) {
      if (normalizeNumeric(accepted) === normalized) return 'correct';
    }
    return 'wrong';
  }
  fail('Unknown question type');
}

export function summarizeAttempt(session, questions, now) {
  if (!isObj(session)) fail('session is required');
  validateDate(now);
  if (!Array.isArray(questions)) fail('questions is required');
  const byId = new Map();
  for (const q of questions) {
    if (!isObj(q) || typeof q.id !== 'string') fail('Question is malformed');
    if (byId.has(q.id)) fail('Duplicate question supplied to summarizeAttempt');
    byId.set(q.id, q);
  }
  for (const qid of session.questionIds) if (!byId.has(qid)) fail('Missing question for session id');

  const subtestOrder = [];
  const bySubtest = new Map();
  let correct = 0;
  let wrong = 0;
  let unanswered = 0;
  const answers = {};
  const elapsedByQuestion = {};

  for (const qid of session.questionIds) {
    const question = byId.get(qid);
    if (!subtestOrder.includes(question.subtestId)) {
      subtestOrder.push(question.subtestId);
      bySubtest.set(question.subtestId, { subtestId: question.subtestId, correct: 0, wrong: 0, unanswered: 0, total: 0, elapsedMs: 0 });
    }
    const row = bySubtest.get(question.subtestId);
    const response = Object.prototype.hasOwnProperty.call(session.answers, qid) ? session.answers[qid] : undefined;
    const status = gradeQuestion(question, response);
    if (status === 'correct') { correct++; row.correct++; }
    else if (status === 'wrong') { wrong++; row.wrong++; }
    else { unanswered++; row.unanswered++; }
    row.total++;
    const elapsed = typeof session.elapsedByQuestion[qid] === 'number' && session.elapsedByQuestion[qid] > 0
      ? Math.floor(session.elapsedByQuestion[qid]) : 0;
    row.elapsedMs += elapsed;
    elapsedByQuestion[qid] = elapsed;
    if (response !== undefined) answers[qid] = response;
  }

  const total = session.questionIds.length;
  const accuracy = total > 0 ? (correct / total) * 100 : 0;
  const result = {
    id: session.id,
    examKey: session.examKey,
    contentVersion: session.contentVersion,
    packIds: session.packIds.slice(),
    mode: session.mode,
    questionIds: session.questionIds.slice(),
    answers,
    flaggedIds: session.flaggedIds.slice(),
    checkedIds: session.checkedIds.slice(),
    elapsedByQuestion,
    startedAt: session.startedAt,
    submittedAt: now,
    totalElapsedMs: Math.max(0, now - session.startedAt),
    summary: {
      correct,
      wrong,
      unanswered,
      total,
      accuracy,
      bySubtest: subtestOrder.map((id) => bySubtest.get(id))
    }
  };
  if (Object.prototype.hasOwnProperty.call(session, 'integrity')) {
    let integrity = session.integrity;
    if (session.mode === 'mock' && hasTooFastAnswers(elapsedByQuestion, answers, session.questionIds)) {
      integrity = appendViolation(integrity, 'too-fast', now);
    }
    result.integrity = evaluateIntegrity(integrity);
  }
  return result;
}
