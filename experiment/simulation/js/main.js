(() => {
const { applyOperation, createInitialState } = globalThis.CacheCoherence;

const root = document.getElementById('simulator');
const stateNames = { M: 'Modified', E: 'Exclusive', S: 'Shared', I: 'Invalid' };
let processorCount = 2;
let protocol = 'MSI';
let memoryValue = '10';
let simulation = createInitialState(protocol, processorCount, memoryValue);

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stateBadge(state) {
  return `<span class="state state-${state}" title="${stateNames[state]}">${state}</span>`;
}

function render() {
  const processorOptions = Array.from({ length: processorCount }, (_, index) =>
    `<option value="${index}">P${index}</option>`
  ).join('');
  const cacheRows = simulation.caches
    .map(
      (cache, index) => `
        <tr>
          <th scope="row">P${index}</th>
          <td>${stateBadge(cache.state)} <span>${stateNames[cache.state]}</span></td>
          <td>${cache.state === 'I' ? '—' : escapeHtml(cache.value)}</td>
        </tr>`
    )
    .join('');
  const historyRows = [...simulation.history]
    .reverse()
    .map(
      (entry) => `
        <tr>
          <td>${entry.step}</td>
          <td>${entry.processor}</td>
          <td>${escapeHtml(entry.operation)}</td>
          <td>${stateBadge(entry.state)}</td>
          <td>${escapeHtml(entry.bus)}</td>
          <td>${escapeHtml(entry.value)}</td>
        </tr>`
    )
    .join('');

  root.innerHTML = `
    <section class="controls" aria-label="Simulation controls">
      <label>Protocol
        <select id="protocol">
          <option value="MSI" ${protocol === 'MSI' ? 'selected' : ''}>MSI</option>
          <option value="MESI" ${protocol === 'MESI' ? 'selected' : ''}>MESI</option>
        </select>
      </label>
      <label>Processors
        <select id="processor-count">
          ${[2, 3, 4]
            .map((count) => `<option value="${count}" ${count === processorCount ? 'selected' : ''}>${count}</option>`)
            .join('')}
        </select>
      </label>
      <label>Main-memory value for X
        <input id="memory-value" type="text" value="${escapeHtml(memoryValue)}" maxlength="32" />
      </label>
      <button id="reset" type="button" class="button button-secondary">Reset simulation</button>
    </section>

    <section class="operation-panel" aria-labelledby="operation-title">
      <h2 id="operation-title">Issue a processor operation</h2>
      <div class="operation-controls">
        <label>Processor
          <select id="processor">${processorOptions}</select>
        </label>
        <button id="read" type="button" class="button">Read X</button>
        <label>Write value
          <input id="write-value" type="text" maxlength="32" value="20" />
        </label>
        <button id="write" type="button" class="button">Write X</button>
      </div>
      <p id="status" class="status" role="status" aria-live="polite">
        ${protocol} initialized. All cache lines are Invalid; memory contains X = ${escapeHtml(memoryValue)}.
      </p>
    </section>

    <div class="dashboard">
      <section class="panel" aria-labelledby="cache-title">
        <h2 id="cache-title">Cache lines</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Processor</th><th>State</th><th>Value of X</th></tr></thead>
            <tbody>${cacheRows}</tbody>
          </table>
        </div>
        <p class="memory-value"><strong>Main memory:</strong> X = ${escapeHtml(simulation.memoryValue)}</p>
      </section>
      <section class="panel" aria-labelledby="stats-title">
        <h2 id="stats-title">Activity</h2>
        <dl class="stats">
          <div><dt>Bus requests</dt><dd>${simulation.stats.busTransactions}</dd></div>
          <div><dt>Cache hits</dt><dd>${simulation.stats.hits}</dd></div>
          <div><dt>Cache misses</dt><dd>${simulation.stats.misses}</dd></div>
          <div><dt>Dirty interventions</dt><dd>${simulation.stats.interventions}</dd></div>
          <div><dt>Memory write-backs</dt><dd>${simulation.stats.writebacks}</dd></div>
        </dl>
      </section>
    </div>

    <section class="panel" aria-labelledby="log-title">
      <h2 id="log-title">Bus and operation log</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Step</th><th>Processor</th><th>Operation</th><th>Resulting state</th><th>Bus activity</th><th>Value read/written</th></tr></thead>
          <tbody>
            ${historyRows || '<tr><td colspan="6" class="empty">No operations yet. Choose a processor and start with Read X or Write X.</td></tr>'}
          </tbody>
        </table>
      </div>
    </section>
    <p class="model-note">
      Model: one shared block (X) with write-invalidate snooping. A read miss with no cached copy enters E in MESI and S in MSI.
      A dirty owner supplies the latest value on a read miss, transitions to S, and writes the value back to modeled main memory.
    </p>`;

  root.querySelector('#protocol').addEventListener('change', (event) => {
    protocol = event.target.value;
    resetSimulation();
  });
  root.querySelector('#processor-count').addEventListener('change', (event) => {
    processorCount = Number(event.target.value);
    resetSimulation();
  });
  root.querySelector('#memory-value').addEventListener('change', (event) => {
    const candidate = event.target.value.trim();
    if (!candidate) {
      setStatus('Main-memory value cannot be empty. The previous value is retained.', true);
      event.target.value = memoryValue;
      return;
    }
    memoryValue = candidate;
    resetSimulation();
  });
  root.querySelector('#reset').addEventListener('click', resetSimulation);
  root.querySelector('#read').addEventListener('click', () => perform('read'));
  root.querySelector('#write').addEventListener('click', () => {
    const value = root.querySelector('#write-value').value.trim();
    if (!value) {
      setStatus('Enter a non-empty value before writing X.', true);
      root.querySelector('#write-value').focus();
      return;
    }
    perform('write', value);
  });
}

function setStatus(message, isError = false) {
  const status = root.querySelector('#status');
  status.textContent = message;
  status.classList.toggle('status-error', isError);
}

function perform(operation, value) {
  const processorIndex = Number(root.querySelector('#processor').value);
  const writeValue = root.querySelector('#write-value').value;
  try {
    simulation = applyOperation(simulation, processorIndex, operation, value);
  } catch (error) {
    setStatus(error.message, true);
    return;
  }

  const latest = simulation.history[simulation.history.length - 1];
  const detail = operation === 'read' ? `read X = ${latest.value}` : `wrote X = ${latest.value}`;
  render();
  root.querySelector('#processor').value = String(processorIndex);
  root.querySelector('#write-value').value = writeValue;
  setStatus(`${latest.processor} ${detail}. ${latest.previousState} → ${latest.state}; bus: ${latest.bus}.`);
}

function resetSimulation() {
  simulation = createInitialState(protocol, processorCount, memoryValue);
  render();
  setStatus(`${protocol} initialized. All cache lines are Invalid; memory contains X = ${memoryValue}.`);
}

if (root) render();
})();
