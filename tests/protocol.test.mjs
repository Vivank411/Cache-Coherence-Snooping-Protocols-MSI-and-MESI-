import test from 'node:test';
import assert from 'node:assert/strict';
import '../experiment/simulation/js/protocol.js';
const { applyOperation, createInitialState } = globalThis.CacheCoherence;

test('MSI shared writes invalidate peer copies and dirty reads return the latest value', () => {
  let state = createInitialState('MSI', 2, '10');
  state = applyOperation(state, 0, 'read');
  state = applyOperation(state, 1, 'read');
  state = applyOperation(state, 0, 'write', '20');

  assert.deepEqual(state.caches.map((cache) => cache.state), ['M', 'I']);
  assert.equal(state.history[2].bus, 'BusUpgr');

  state = applyOperation(state, 1, 'read');
  assert.deepEqual(state.caches.map((cache) => cache.state), ['S', 'S']);
  assert.equal(state.caches[1].value, '20');
  assert.equal(state.memoryValue, '20');
  assert.equal(state.history[3].bus, 'BusRd + Flush dirty data to memory');
  assert.equal(state.stats.interventions, 1);
  assert.equal(state.stats.writebacks, 1);
});

test('MESI enters Exclusive on a clean private read and upgrades silently on write', () => {
  let state = createInitialState('MESI', 2, '10');
  state = applyOperation(state, 0, 'read');

  assert.equal(state.caches[0].state, 'E');
  assert.equal(state.history[0].bus, 'BusRd');

  state = applyOperation(state, 0, 'write', '20');
  assert.equal(state.caches[0].state, 'M');
  assert.equal(state.history[1].bus, 'None');
  assert.equal(state.stats.busTransactions, 1);
});

test('BusRdX invalidates clean peer copies and grants Modified to the writer', () => {
  let state = createInitialState('MESI', 3, '10');
  state = applyOperation(state, 0, 'read');
  state = applyOperation(state, 1, 'read');
  state = applyOperation(state, 2, 'write', '30');

  assert.deepEqual(state.caches.map((cache) => cache.state), ['I', 'I', 'M']);
  assert.equal(state.history[2].bus, 'BusRdX');
  assert.equal(state.caches[2].value, '30');
});

test('BusRdX flushes a dirty owner before granting write ownership to another cache', () => {
  let state = createInitialState('MSI', 2, '10');
  state = applyOperation(state, 0, 'write', '20');
  state = applyOperation(state, 1, 'write', '30');

  assert.deepEqual(state.caches.map((cache) => cache.state), ['I', 'M']);
  assert.equal(state.memoryValue, '20');
  assert.equal(state.caches[1].value, '30');
  assert.equal(state.history[1].bus, 'BusRdX + Flush dirty data to memory');

  state = applyOperation(state, 0, 'read');
  assert.deepEqual(state.caches.map((cache) => cache.state), ['S', 'S']);
  assert.equal(state.caches[0].value, '30');
  assert.equal(state.memoryValue, '30');
});

test('invalid inputs are rejected without changing the input state', () => {
  const state = createInitialState('MSI', 2, '10');

  assert.throws(() => applyOperation(state, 2, 'read'), RangeError);
  assert.throws(() => applyOperation(state, 0, 'write', '  '), TypeError);
  assert.deepEqual(state.caches.map((cache) => cache.state), ['I', 'I']);
  assert.equal(state.history.length, 0);
});
