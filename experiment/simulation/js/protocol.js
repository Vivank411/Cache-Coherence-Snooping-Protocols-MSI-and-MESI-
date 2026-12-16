(() => {
const VALID_PROTOCOLS = new Set(['MSI', 'MESI']);
const VALID_OPERATIONS = new Set(['read', 'write']);

function createInitialState(protocol = 'MSI', processorCount = 2, memoryValue = '10') {
  if (!VALID_PROTOCOLS.has(protocol)) {
    throw new TypeError(`Unsupported protocol: ${protocol}`);
  }
  if (!Number.isInteger(processorCount) || processorCount < 2 || processorCount > 4) {
    throw new RangeError('Processor count must be between 2 and 4.');
  }

  return {
    protocol,
    memoryValue: String(memoryValue),
    caches: Array.from({ length: processorCount }, () => ({ state: 'I', value: null })),
    history: [],
    stats: { busTransactions: 0, hits: 0, misses: 0, interventions: 0, writebacks: 0 },
  };
}

function applyOperation(state, processorIndex, operation, writeValue) {
  if (!Number.isInteger(processorIndex) || processorIndex < 0 || processorIndex >= state.caches.length) {
    throw new RangeError('Processor index is outside the configured cache array.');
  }
  if (!VALID_OPERATIONS.has(operation)) {
    throw new TypeError(`Unsupported processor operation: ${operation}`);
  }
  if (operation === 'write' && (writeValue === undefined || String(writeValue).trim() === '')) {
    throw new TypeError('A non-empty value is required for a write.');
  }

  const next = {
    ...state,
    caches: state.caches.map((cache) => ({ ...cache })),
    history: [...state.history],
    stats: { ...state.stats },
  };
  const requester = next.caches[processorIndex];
  const previousState = requester.state;
  const otherCaches = next.caches.filter((_, index) => index !== processorIndex);
  const validPeers = otherCaches.filter((cache) => cache.state !== 'I');
  const events = [];
  let resultValue = requester.value;

  if (operation === 'read') {
    if (requester.state !== 'I') {
      next.stats.hits += 1;
    } else {
      next.stats.misses += 1;
      events.push('BusRd');
      next.stats.busTransactions += 1;
      const dirtyOwner = otherCaches.find((cache) => cache.state === 'M');
      if (dirtyOwner) {
        next.memoryValue = dirtyOwner.value;
        dirtyOwner.state = 'S';
        next.stats.interventions += 1;
        next.stats.writebacks += 1;
        events.push('Flush dirty data to memory');
      }

      const sharedCopyExists = validPeers.length > 0;
      requester.state =
        next.protocol === 'MESI' && !sharedCopyExists && !dirtyOwner ? 'E' : 'S';
      requester.value = dirtyOwner ? dirtyOwner.value : next.memoryValue;
      if (requester.state === 'S') {
        otherCaches.forEach((cache) => {
          if (cache.state === 'E') cache.state = 'S';
        });
      }
      resultValue = requester.value;
    }
  } else {
    const newValue = String(writeValue);
    if (requester.state === 'I') {
      next.stats.misses += 1;
      events.push('BusRdX');
      next.stats.busTransactions += 1;
      const dirtyOwner = otherCaches.find((cache) => cache.state === 'M');
      if (dirtyOwner) {
        next.memoryValue = dirtyOwner.value;
        next.stats.interventions += 1;
        next.stats.writebacks += 1;
        events.push('Flush dirty data to memory');
      }
      otherCaches.forEach((cache) => {
        if (cache.state !== 'I') cache.state = 'I';
      });
    } else {
      next.stats.hits += 1;
      if (requester.state === 'S') {
        events.push('BusUpgr');
        next.stats.busTransactions += 1;
        otherCaches.forEach((cache) => {
          if (cache.state === 'S') cache.state = 'I';
        });
      }
    }
    requester.state = 'M';
    requester.value = newValue;
    resultValue = newValue;
  }

  const entry = {
    step: next.history.length + 1,
    processor: `P${processorIndex}`,
    operation: operation === 'read' ? 'Read X' : `Write X = ${String(writeValue)}`,
    previousState,
    state: requester.state,
    bus: events.length ? events.join(' + ') : 'None',
    value: resultValue,
    cacheStates: next.caches.map((cache) => cache.state),
  };
  next.history.push(entry);
  return next;
}

globalThis.CacheCoherence = Object.freeze({ createInitialState, applyOperation });
})();
