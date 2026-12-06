import test from 'node:test';
import assert from 'node:assert/strict';
import { countStatuses, demo, restoreDemo, serializeDemo, updateStatus } from './appointments.js';

test('shows four synthetic appointments and accurate initial counts', () => {
  assert.equal(demo.length, 4);
  assert.deepEqual(countStatuses(demo), { Scheduled: 1, 'Checked in': 1, Waiting: 1, Completed: 1 });
});

test('changing an appointment updates its status and the counts without mutating the demo', () => {
  const next = updateStatus(demo, 'DEMO-01', 'Waiting');
  assert.equal(next[0].status, 'Waiting');
  assert.equal(countStatuses(next).Waiting, 2);
  assert.equal(demo[0].status, 'Scheduled');
});

test('invalid status and unknown appointment leave the list unchanged', () => {
  assert.equal(updateStatus(demo, 'DEMO-01', 'Invalid'), demo);
  assert.equal(updateStatus(demo, 'UNKNOWN', 'Completed'), demo);
});

test('saved status survives reload; corrupted or unrecognized records are ignored', () => {
  const next = updateStatus(demo, 'DEMO-02', 'Completed');
  assert.deepEqual(restoreDemo(serializeDemo(next)), next);
  assert.deepEqual(restoreDemo('invalid-json'), demo);
  assert.deepEqual(restoreDemo('{"UNKNOWN":"Waiting","DEMO-01":"Invalid"}'), demo);
});
