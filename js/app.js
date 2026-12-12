/**
 * Main Virtual Labs 9-Section Page Controller.
 * Matches official Virtual Labs Phase 3 sidebar & content structure.
 */
(function (global) {
  const VLab = (global.VLab = global.VLab || {});

  const SECTIONS = [
    'aim',
    'theory',
    'pretest',
    'procedure',
    'simulation',
    'posttest',
    'references',
    'contributors',
    'feedback',
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function statePill(code) {
    return `<span class="state-pill state-${escapeHtml(code)}">${escapeHtml(code)}</span>`;
  }

  function renderAim(container) {
    const aim = VLab.CONTENT.aim;
    container.innerHTML = `
      <h2 class="section-heading">Aim</h2>
      ${aim.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}

      <h3>Learning Objectives</h3>
      <p>After completing this experiment, students should be able to:</p>
      <ol>
        ${aim.objectives.map((obj) => `<li>${escapeHtml(obj)}</li>`).join('')}
      </ol>

      <h3>Expected Outcome</h3>
      <div class="vl-callout">
        ${escapeHtml(aim.expectedOutcome)}
      </div>
    `;
  }

  function renderTheory(container) {
    container.innerHTML = `
      <h2 class="section-heading">Theory</h2>

      <h3>1. Introduction to Cache Memory</h3>
      <p>
        Cache memory is a small, high-speed memory located close to or within the processor. It stores frequently
        accessed data and instructions to reduce average memory access time.
      </p>
      <p>Modern processors use multiple levels of cache, commonly L1, L2 and L3.</p>
      <p>
        In a multiprocessor system, each processor may have its own private cache while sharing main memory. This
        improves performance but introduces a problem when multiple processors access and modify the same memory
        location.
      </p>

      <h3>2. What is Cache Coherence?</h3>
      <p>
        Cache coherence is the mechanism that maintains a consistent view of shared memory across multiple processor
        caches.
      </p>
      <p>
        Consider two processors, <strong>P0</strong> and <strong>P1</strong>, both holding a cached copy of memory
        location <code>X</code>. If P0 modifies <code>X</code>, the copy stored in P1 may become outdated. Without a
        coherence mechanism, P1 might continue reading an old value.
      </p>
      <p>
        Cache-coherence protocols prevent this problem by controlling how cached copies are shared, modified and
        invalidated.
      </p>

      <h3>3. Snooping-Based Cache Coherence</h3>
      <p>
        Snooping is a cache-coherence mechanism in which each cache controller monitors transactions broadcast on a
        shared communication bus. When a processor performs a memory operation, other cache controllers observe the
        bus transaction and update their cache states when necessary.
      </p>
      <p>Two principal approaches are:</p>
      <ul>
        <li><strong>Write-invalidate:</strong> Other cached copies are invalidated before a processor modifies a shared block.</li>
        <li><strong>Write-update:</strong> Other cached copies are updated when a processor modifies a block.</li>
      </ul>
      <p>This experiment focuses on <strong>write-invalidate snooping protocols</strong>.</p>

      <figure class="vl-figure">
        ${VLab.DIAGRAMS.snoopingArchitectureSvg()}
        <figcaption>Figure 1: Shared-memory multiprocessor architecture with private caches, snooping controllers, and a shared bus.</figcaption>
      </figure>

      <h3>4. MSI Protocol</h3>
      <p>MSI is a three-state cache-coherence protocol.</p>

      <h4>MSI Cache States</h4>
      <div class="table-wrap">
        <table class="vl-table">
          <thead>
            <tr><th>State</th><th>Name</th><th>Meaning</th></tr>
          </thead>
          <tbody>
            <tr><td>${statePill('M')}</td><td>Modified</td><td>The cache holds the only valid copy of the block, and the copy is dirty. Main memory may contain an older value.</td></tr>
            <tr><td>${statePill('S')}</td><td>Shared</td><td>The cache contains a clean copy. Other processors may also have a copy.</td></tr>
            <tr><td>${statePill('I')}</td><td>Invalid</td><td>The cache line does not contain a valid copy of the requested memory block.</td></tr>
          </tbody>
        </table>
      </div>

      <h4>MSI Local Processor Transitions</h4>
      <div class="table-wrap">
        <table class="vl-table">
          <thead>
            <tr><th>Current State</th><th>Processor Event</th><th>Bus Transaction</th><th>Next State</th></tr>
          </thead>
          <tbody>
            <tr><td>${statePill('I')}</td><td>Read</td><td><code>BusRd</code></td><td>${statePill('S')}</td></tr>
            <tr><td>${statePill('I')}</td><td>Write</td><td><code>BusRdX</code></td><td>${statePill('M')}</td></tr>
            <tr><td>${statePill('S')}</td><td>Read</td><td>None</td><td>${statePill('S')}</td></tr>
            <tr><td>${statePill('S')}</td><td>Write</td><td><code>BusUpgr</code></td><td>${statePill('M')}</td></tr>
            <tr><td>${statePill('M')}</td><td>Read</td><td>None</td><td>${statePill('M')}</td></tr>
            <tr><td>${statePill('M')}</td><td>Write</td><td>None</td><td>${statePill('M')}</td></tr>
          </tbody>
        </table>
      </div>

      <h4>MSI Snooped Bus Transitions</h4>
      <div class="table-wrap">
        <table class="vl-table">
          <thead>
            <tr><th>Observed Bus Transaction</th><th>Current State in Snooping Cache</th><th>Next State</th></tr>
          </thead>
          <tbody>
            <tr><td><code>BusRd</code></td><td>${statePill('M')}</td><td>${statePill('S')}</td></tr>
            <tr><td><code>BusRd</code></td><td>${statePill('S')}</td><td>${statePill('S')}</td></tr>
            <tr><td><code>BusRd</code></td><td>${statePill('I')}</td><td>${statePill('I')}</td></tr>
            <tr><td><code>BusRdX</code></td><td>${statePill('M')}</td><td>${statePill('I')}</td></tr>
            <tr><td><code>BusRdX</code></td><td>${statePill('S')}</td><td>${statePill('I')}</td></tr>
            <tr><td><code>BusRdX</code></td><td>${statePill('I')}</td><td>${statePill('I')}</td></tr>
            <tr><td><code>BusUpgr</code></td><td>${statePill('S')}</td><td>${statePill('I')}</td></tr>
            <tr><td><code>BusUpgr</code></td><td>${statePill('I')}</td><td>${statePill('I')}</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        When another processor reads a block held in <strong>Modified</strong> state, the owner must supply or write
        back dirty data according to the selected system model before the block can be shared.
      </p>

      <figure class="vl-figure">
        ${VLab.DIAGRAMS.msiDiagramSvg()}
        <figcaption>Figure 2: MSI cache-coherence state transition diagram.</figcaption>
      </figure>

      <h3>5. MESI Protocol</h3>
      <p>MESI extends MSI by introducing an additional state called <strong>Exclusive</strong>.</p>

      <h4>MESI Cache States</h4>
      <div class="table-wrap">
        <table class="vl-table">
          <thead>
            <tr><th>State</th><th>Name</th><th>Meaning</th></tr>
          </thead>
          <tbody>
            <tr><td>${statePill('M')}</td><td>Modified</td><td>The cache holds the only valid dirty copy of the block.</td></tr>
            <tr><td>${statePill('E')}</td><td>Exclusive</td><td>The cache holds the only valid clean copy of the block. Main memory is up to date.</td></tr>
            <tr><td>${statePill('S')}</td><td>Shared</td><td>The cache holds a clean copy that may also exist in other processor caches.</td></tr>
            <tr><td>${statePill('I')}</td><td>Invalid</td><td>The cache line does not contain a valid copy.</td></tr>
          </tbody>
        </table>
      </div>

      <h4>MESI Local Processor Transitions</h4>
      <div class="table-wrap">
        <table class="vl-table">
          <thead>
            <tr><th>Current State</th><th>Processor Event</th><th>Bus Transaction</th><th>Next State</th></tr>
          </thead>
          <tbody>
            <tr><td>${statePill('I')}</td><td>Read, no other cache has a copy</td><td><code>BusRd</code></td><td>${statePill('E')}</td></tr>
            <tr><td>${statePill('I')}</td><td>Read, another cache has a copy</td><td><code>BusRd</code></td><td>${statePill('S')}</td></tr>
            <tr><td>${statePill('I')}</td><td>Write</td><td><code>BusRdX</code></td><td>${statePill('M')}</td></tr>
            <tr><td>${statePill('S')}</td><td>Read</td><td>None</td><td>${statePill('S')}</td></tr>
            <tr><td>${statePill('S')}</td><td>Write</td><td><code>BusUpgr</code></td><td>${statePill('M')}</td></tr>
            <tr><td>${statePill('E')}</td><td>Read</td><td>None</td><td>${statePill('E')}</td></tr>
            <tr><td>${statePill('E')}</td><td>Write</td><td>None</td><td>${statePill('M')}</td></tr>
            <tr><td>${statePill('M')}</td><td>Read</td><td>None</td><td>${statePill('M')}</td></tr>
            <tr><td>${statePill('M')}</td><td>Write</td><td>None</td><td>${statePill('M')}</td></tr>
          </tbody>
        </table>
      </div>

      <h4>MESI Snooped Bus Transitions</h4>
      <div class="table-wrap">
        <table class="vl-table">
          <thead>
            <tr>
              <th>Bus Transaction Observed by Another Cache</th>
              <th>${statePill('M')}</th>
              <th>${statePill('E')}</th>
              <th>${statePill('S')}</th>
              <th>${statePill('I')}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>BusRd</code></td>
              <td>${statePill('S')}</td>
              <td>${statePill('S')}</td>
              <td>${statePill('S')}</td>
              <td>${statePill('I')}</td>
            </tr>
            <tr>
              <td><code>BusRdX</code></td>
              <td>${statePill('I')}</td>
              <td>${statePill('I')}</td>
              <td>${statePill('I')}</td>
              <td>${statePill('I')}</td>
            </tr>
            <tr>
              <td><code>BusUpgr</code></td>
              <td>Not a legal coexistence with M</td>
              <td>Not a legal coexistence with E</td>
              <td>${statePill('I')}</td>
              <td>${statePill('I')}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="vl-callout">
        <strong>Important:</strong> <code>BusUpgr</code> is issued by a requester that already holds a Shared copy.
        A Modified or Exclusive copy cannot legitimately coexist with that requester's Shared copy for the same address
        under the MESI invariant.
      </div>

      <h4>Exclusive-State Optimization</h4>
      <p>
        When a processor reads a block and no other cache holds a valid copy, MESI can place the block in
        <strong>Exclusive</strong> state. If that processor subsequently writes the block, it can change locally from
        <strong>E</strong> to <strong>M</strong> without issuing <code>BusUpgr</code>. This is the central optimization
        introduced by MESI compared with MSI.
      </p>

      <figure class="vl-figure">
        ${VLab.DIAGRAMS.mesiDiagramSvg()}
        <figcaption>Figure 3: MESI cache-coherence state transition diagram highlighting the silent E → M optimization.</figcaption>
      </figure>

      <h3>6. Bus Transactions</h3>
      <div class="table-wrap">
        <table class="vl-table">
          <thead>
            <tr><th>Transaction</th><th>Description</th></tr>
          </thead>
          <tbody>
            <tr><td><code>BusRd</code></td><td>Requests a memory block for reading.</td></tr>
            <tr><td><code>BusRdX</code></td><td>Requests a block with exclusive write ownership; other cached copies are invalidated.</td></tr>
            <tr><td><code>BusUpgr</code></td><td>Requests write permission for an already cached Shared block and invalidates other copies.</td></tr>
            <tr><td><code>Flush / Write-back</code></td><td>Supplies dirty data or writes it back to the memory system.</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        The exact timing and destination of dirty-data transfers depend on the bus and memory-system model documented
        in the Simulation section.
      </p>

      <h3>7. Difference Between MSI and MESI</h3>
      <div class="table-wrap">
        <table class="vl-table">
          <thead>
            <tr><th>Parameter</th><th>MSI</th><th>MESI</th></tr>
          </thead>
          <tbody>
            <tr><td>Number of states</td><td>3</td><td>4</td></tr>
            <tr><td>Exclusive state</td><td>Absent</td><td>Present</td></tr>
            <tr><td>Clean private read</td><td>Shared</td><td>Exclusive, if no other copy exists</td></tr>
            <tr><td>Exclusive-to-Modified write</td><td>Not applicable</td><td>Silent local transition</td></tr>
            <tr><td>Upgrade overhead</td><td>May be required after a Shared read</td><td>Avoided for an Exclusive line</td></tr>
            <tr><td>Complexity</td><td>Relatively simple</td><td>More complex</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        MESI can reduce unnecessary bus transactions by allowing a processor holding an Exclusive clean copy to modify
        it locally without issuing <code>BusUpgr</code>. MESI does not guarantee fewer transactions for every workload.
      </p>

      <h3>8. Example of Cache Coherence</h3>
      <p>Consider two processors, P0 and P1, accessing the same memory location <code>X</code>:</p>
      <ol>
        <li>P0 reads X.</li>
        <li>P1 reads X.</li>
        <li>P0 writes X.</li>
        <li>P1 reads X again.</li>
      </ol>
      <p>
        Students should observe how the protocols maintain consistency by changing cache states and generating
        appropriate bus transactions.
      </p>
    `;
  }

  function renderProcedure(container) {
    container.innerHTML = `
      <h2 class="section-heading">Procedure</h2>
      <p>Follow the steps below to understand and perform the cache-coherence experiment.</p>
      <ol class="procedure-list">
        ${VLab.CONTENT.procedure
          .map(
            (item) => `
              <li class="procedure-step">
                <div class="procedure-step-title">Step ${item.step}: ${escapeHtml(item.title)}</div>
                <div>${escapeHtml(item.detail)}</div>
              </li>
            `
          )
          .join('')}
      </ol>
    `;
  }

  function renderSimulationSection(container) {
    container.innerHTML = `
      <h2 class="section-heading">Simulation</h2>
      <p>
        Select MSI or MESI, choose a processor, and issue reads or writes to shared memory location X.
        The simulator updates cache states and values, records bus requests, and exposes dirty-data interventions.
      </p>
      <div class="simulation-frame-wrap">
        <iframe
          class="simulation-frame"
          src="./experiment/simulation/index.html"
          title="Interactive MSI and MESI cache coherence simulator"
          loading="lazy"
        ></iframe>
      </div>
      <p><a class="vl-link" href="./experiment/simulation/index.html" target="_blank" rel="noopener noreferrer">Open the simulator in a separate tab</a></p>
    `;
  }

  function renderReferences(container) {
    const refs = VLab.CONTENT.references;
    container.innerHTML = `
      <h2 class="section-heading">References</h2>
      <ol class="ref-list">
        ${refs.items
          .map((item) => {
            if (item.url) {
              return `
                <li>
                  ${escapeHtml(item.citation)}<br />
                  <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
                    item.url
                  )}</a>
                </li>
              `;
            }
            return `<li>${escapeHtml(item.citation)}</li>`;
          })
          .join('')}
      </ol>

      <h3>Standards and Attribution Note</h3>
      <div class="vl-callout">
        ${escapeHtml(refs.standardsNote)}
      </div>
    `;
  }

  function renderContributors(container) {
    const c = VLab.CONTENT.contributors;
    container.innerHTML = `
      <h2 class="section-heading">Contributors</h2>

      <h3>Experiment Developer</h3>
      <div class="table-wrap">
        <table class="vl-table">
          <tbody>
            <tr><th style="width:220px;">Name</th><td>${escapeHtml(c.developer.name)}</td></tr>
            <tr><th>Department</th><td>${escapeHtml(c.developer.department)}</td></tr>
            <tr><th>Institute</th><td>${escapeHtml(c.developer.institute)}</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Development Information</h3>
      <div class="table-wrap">
        <table class="vl-table">
          <tbody>
            <tr><th style="width:220px;">Experiment</th><td>${escapeHtml(c.development.experiment)}</td></tr>
            <tr>
              <th>Repository</th>
              <td>
                <a class="vl-link" href="${escapeHtml(
                  c.development.repository
                )}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.development.repository)}</a>
              </td>
            </tr>
            <tr><th>Technology Stack</th><td>${escapeHtml(c.development.stack)}</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Faculty / Subject Matter Expert</h3>
      <div class="table-wrap">
        <table class="vl-table">
          <tbody>
            <tr><th style="width:220px;">Name</th><td>${escapeHtml(c.sme.name)}</td></tr>
            ${c.sme.department ? `<tr><th>Department</th><td>${escapeHtml(c.sme.department)}</td></tr>` : ''}
            <tr><th>Designation</th><td>${escapeHtml(c.sme.designation)}</td></tr>
          </tbody>
        </table>
      </div>
    `;
  }

  function getActiveSectionFromHash() {
    const raw = (global.location.hash || '#aim').replace('#', '').toLowerCase();
    return SECTIONS.includes(raw) ? raw : 'aim';
  }

  function renderSection(sectionId) {
    const contentEl = document.getElementById('vlabs-content');
    const sidebarLinks = document.querySelectorAll('#sidebar-nav .sidebar-link');

    sidebarLinks.forEach((link) => {
      const active = link.dataset.section === sectionId;
      link.classList.toggle('current-item', active);
      if (active) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    switch (sectionId) {
      case 'aim':
        renderAim(contentEl);
        break;
      case 'theory':
        renderTheory(contentEl);
        break;
      case 'pretest':
        VLab.renderQuizSection(contentEl, VLab.CONTENT.pretest, 'vlabs_pretest_state');
        break;
      case 'procedure':
        renderProcedure(contentEl);
        break;
      case 'simulation':
        renderSimulationSection(contentEl);
        break;
      case 'posttest':
        VLab.renderQuizSection(contentEl, VLab.CONTENT.posttest, 'vlabs_posttest_state');
        break;
      case 'references':
        renderReferences(contentEl);
        break;
      case 'contributors':
        renderContributors(contentEl);
        break;
      case 'feedback':
        VLab.renderFeedbackSection(contentEl);
        break;
      default:
        renderAim(contentEl);
    }
  }

  function init() {
    const sidebar = document.getElementById('vlabs-sidebar');
    const toggleBtn = document.getElementById('mobile-menu-toggle');

    if (toggleBtn && sidebar) {
      toggleBtn.addEventListener('click', () => {
        const isOpen = sidebar.classList.toggle('open');
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }

    document.querySelectorAll('#sidebar-nav .sidebar-link').forEach((link) => {
      link.addEventListener('click', () => {
        if (sidebar && sidebar.classList.contains('open')) {
          sidebar.classList.remove('open');
          if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    global.addEventListener('hashchange', () => {
      renderSection(getActiveSectionFromHash());
    });

    renderSection(getActiveSectionFromHash());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
