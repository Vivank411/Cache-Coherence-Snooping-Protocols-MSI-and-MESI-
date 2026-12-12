/**
 * Feedback & Suggestions section with all 8 academic fields,
 * 1-5 rating scale, client-side validation, and transparent local/demo storage.
 */
(function (global) {
  const VLab = (global.VLab = global.VLab || {});
  const STORAGE_KEY = 'vlabs_cache_coherence_feedback_v1';

  const RATING_SCALE = [
    { value: '1', label: '1 - Poor' },
    { value: '2', label: '2 - Fair' },
    { value: '3', label: '3 - Good' },
    { value: '4', label: '4 - Very Good' },
    { value: '5', label: '5 - Excellent' },
  ];

  const RATING_QUESTIONS = [
    { id: 'overallRating', label: 'How would you rate the overall experiment?' },
    { id: 'theoryClarity', label: 'Was the theoretical explanation easy to understand?' },
    { id: 'simulationEase', label: 'Was the MSI/MESI simulation easy to operate?' },
    {
      id: 'transitionClarity',
      label: 'Were the state transitions and bus transactions explained clearly?',
    },
    {
      id: 'learningOutcome',
      label: 'Did the experiment improve your understanding of cache coherence?',
    },
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function loadSubmissions() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveSubmissions(list) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (_) {
      // Ignore storage failures
    }
  }

  VLab.renderFeedbackSection = function renderFeedbackSection(container) {
    let statusMessage = '';
    let errorMessage = '';

    function render() {
      const savedList = loadSubmissions();

      container.innerHTML = `
        <h2 class="section-heading">Feedback and Suggestions</h2>
        <p>
          Your feedback is valuable in improving this virtual laboratory. Please share your experience
          regarding the content, simulation, usability and overall learning outcomes.
        </p>

        <div class="vl-callout">
          <strong>Local Demo Mode Notice:</strong> This static Virtual Labs site has no backend server configured.
          Submitted feedback is validated and saved locally in your browser (<code>localStorage</code>) for demonstration
          and review rather than transmitted to a remote server.
        </div>

        ${
          statusMessage
            ? `<div class="quiz-feedback correct" role="status">${escapeHtml(statusMessage)}</div>`
            : ''
        }
        ${
          errorMessage
            ? `<div class="quiz-feedback incorrect" role="alert">${escapeHtml(errorMessage)}</div>`
            : ''
        }

        <form id="vlabs-feedback-form" class="feedback-form" novalidate>
          <div class="form-row">
            <label for="fb-name">1. Name (optional)</label>
            <input type="text" id="fb-name" name="name" placeholder="Enter your name" />
          </div>

          <div class="form-row">
            <label for="fb-email">2. Email (optional)</label>
            <input type="email" id="fb-email" name="email" placeholder="name@example.edu" />
          </div>

          ${RATING_QUESTIONS.map(
            (q, idx) => `
              <div class="form-row">
                <fieldset class="rating-fieldset">
                  <legend>${idx + 3}. ${escapeHtml(q.label)} <span aria-hidden="true">*</span></legend>
                  <div class="rating-options">
                    ${RATING_SCALE.map(
                      (r) => `
                        <label class="rating-option">
                          <input type="radio" name="${escapeHtml(q.id)}" value="${escapeHtml(r.value)}" required />
                          <span>${escapeHtml(r.label)}</span>
                        </label>
                      `
                    ).join('')}
                  </div>
                </fieldset>
              </div>
            `
          ).join('')}

          <div class="form-row">
            <label for="fb-suggestions">8. What improvements would you suggest?</label>
            <textarea
              id="fb-suggestions"
              name="suggestions"
              placeholder="Share suggestions for theory explanations, quizzes, or simulation usability..."
            ></textarea>
          </div>

          <div class="quiz-actions">
            <button type="submit" class="vl-btn">Submit Feedback</button>
            <button type="reset" class="vl-btn vl-btn-secondary">Clear Form</button>
          </div>
        </form>

        ${
          savedList.length > 0
            ? `
              <div class="feedback-history">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:10px;">
                  <h3 style="margin:0;">Locally Recorded Demo Submissions (${savedList.length})</h3>
                  <button type="button" id="clear-local-feedback" class="vl-btn vl-btn-secondary">Clear Local History</button>
                </div>
                ${savedList
                  .map(
                    (item) => `
                      <div class="feedback-entry">
                        <div>
                          <strong>${escapeHtml(item.name || 'Anonymous Learner')}</strong>
                          ${item.email ? `(${escapeHtml(item.email)})` : ''}
                          &middot; <span style="color:#57606a;">${escapeHtml(item.submittedAt)}</span>
                        </div>
                        <div style="margin-top:4px;">
                          Overall: <strong>${escapeHtml(item.overallRating)}/5</strong> |
                          Theory: <strong>${escapeHtml(item.theoryClarity)}/5</strong> |
                          Simulation: <strong>${escapeHtml(item.simulationEase)}/5</strong> |
                          Transitions: <strong>${escapeHtml(item.transitionClarity)}/5</strong> |
                          Outcome: <strong>${escapeHtml(item.learningOutcome)}/5</strong>
                        </div>
                        ${
                          item.suggestions
                            ? `<div style="margin-top:4px;"><em>Suggestion:</em> ${escapeHtml(
                                item.suggestions
                              )}</div>`
                            : ''
                        }
                      </div>
                    `
                  )
                  .join('')}
              </div>
            `
            : ''
        }
      `;

      const form = container.querySelector('#vlabs-feedback-form');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          statusMessage = '';
          errorMessage = '';

          const data = new FormData(form);
          const name = String(data.get('name') || '').trim();
          const email = String(data.get('email') || '').trim();
          const suggestions = String(data.get('suggestions') || '').trim();

          if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            errorMessage = 'Please enter a valid email address or leave the email field blank.';
            render();
            return;
          }

          const ratings = {};
          for (const q of RATING_QUESTIONS) {
            const val = data.get(q.id);
            if (!val) {
              errorMessage = `Please select a rating (1 to 5) for: "${q.label}"`;
              render();
              return;
            }
            ratings[q.id] = String(val);
          }

          const entry = {
            name,
            email,
            ...ratings,
            suggestions,
            submittedAt: new Date().toLocaleString(),
          };

          const list = loadSubmissions();
          list.unshift(entry);
          saveSubmissions(list);

          statusMessage =
            'Thank you! Your feedback has been recorded locally in demo mode (no backend server configured).';
          render();
        });
      }

      const clearBtn = container.querySelector('#clear-local-feedback');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          saveSubmissions([]);
          statusMessage = 'Local demo feedback history cleared.';
          errorMessage = '';
          render();
        });
      }
    }

    render();
  };
})(window);
