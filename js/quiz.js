/**
 * Reusable Pretest / Posttest MCQ component with radio-button answers,
 * score calculation, per-question explanations, and retake support.
 */
(function (global) {
  const VLab = (global.VLab = global.VLab || {});

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  VLab.renderQuizSection = function renderQuizSection(container, quizConfig, storageKey) {
    const questions = quizConfig.questions;
    let submitted = false;
    let selections = {};

    try {
      const saved = global.sessionStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        selections = parsed.selections || {};
        submitted = Boolean(parsed.submitted);
      }
    } catch (_) {
      // Ignore storage errors in restricted environments
    }

    function persist() {
      try {
        global.sessionStorage.setItem(
          storageKey,
          JSON.stringify({ selections, submitted })
        );
      } catch (_) {
        // Ignore storage errors
      }
    }

    function render() {
      let score = 0;
      if (submitted) {
        questions.forEach((q) => {
          if (selections[q.id] === q.correct) score += 1;
        });
      }

      const answeredCount = Object.keys(selections).length;

      container.innerHTML = `
        <h2 class="section-heading">${escapeHtml(quizConfig.title)}</h2>
        <p>${escapeHtml(quizConfig.purpose)}</p>

        <div class="quiz-meta">
          <span><strong>Total Questions:</strong> ${questions.length}</span>
          <span><strong>Answered:</strong> ${answeredCount} / ${questions.length}</span>
          ${
            submitted
              ? `<span><strong>Score:</strong> ${score} / ${questions.length} (${Math.round(
                  (score / questions.length) * 100
                )}%)</span>`
              : '<span>Select one option per question, then click Submit.</span>'
          }
        </div>

        <form id="quiz-form-${escapeHtml(storageKey)}" novalidate>
          ${questions
            .map((q, index) => {
              const userChoice = selections[q.id] || '';
              const isCorrect = submitted && userChoice === q.correct;
              const statusClass = submitted ? (isCorrect ? 'correct' : 'incorrect') : '';

              const optionEntries = Object.entries(q.options)
                .map(([key, label]) => {
                  const checked = userChoice === key ? 'checked' : '';
                  const disabled = submitted ? 'disabled' : '';
                  return `
                    <label class="quiz-option">
                      <input type="radio" name="${escapeHtml(q.id)}" value="${escapeHtml(
                        key
                      )}" ${checked} ${disabled} />
                      <span><strong>${escapeHtml(key)}.</strong> ${escapeHtml(label)}</span>
                    </label>
                  `;
                })
                .join('');

              let feedbackHtml = '';
              if (submitted) {
                if (isCorrect) {
                  feedbackHtml = `
                    <div class="quiz-feedback correct">
                      <strong>Correct (Answer: ${escapeHtml(q.correct)}).</strong>
                      ${escapeHtml(q.explanation)}
                    </div>
                  `;
                } else {
                  const chosenText = userChoice
                    ? `You selected <strong>${escapeHtml(userChoice)}</strong>.`
                    : 'No option selected.';
                  feedbackHtml = `
                    <div class="quiz-feedback incorrect">
                      <strong>Incorrect.</strong> ${chosenText}
                      Correct answer: <strong>${escapeHtml(q.correct)}</strong>.<br />
                      <strong>Explanation:</strong> ${escapeHtml(q.explanation)}
                    </div>
                  `;
                }
              }

              return `
                <div class="quiz-question ${statusClass}">
                  <div class="quiz-q-title">Q${index + 1}. ${escapeHtml(q.question)}</div>
                  <div class="quiz-options">${optionEntries}</div>
                  ${feedbackHtml}
                </div>
              `;
            })
            .join('')}

          <div class="quiz-actions">
            ${
              !submitted
                ? `<button type="submit" class="vl-btn">Submit ${escapeHtml(
                    quizConfig.title
                  )}</button>`
                : `<button type="button" id="quiz-retake-btn" class="vl-btn vl-btn-orange">Retake ${escapeHtml(
                    quizConfig.title
                  )}</button>`
            }
          </div>

          ${
            submitted
              ? `
                <div class="quiz-score-banner" role="status">
                  Final Score: ${score} out of ${questions.length} (${Math.round(
                  (score / questions.length) * 100
                )}%). Review the explanations above or click Retake to try again.
                </div>
              `
              : ''
          }
        </form>
      `;

      const form = container.querySelector('form');
      if (!submitted && form) {
        form.addEventListener('change', (e) => {
          if (e.target && e.target.type === 'radio') {
            selections[e.target.name] = e.target.value;
            persist();
            const metaSpans = container.querySelectorAll('.quiz-meta span');
            if (metaSpans[1]) {
              metaSpans[1].innerHTML = `<strong>Answered:</strong> ${
                Object.keys(selections).length
              } / ${questions.length}`;
            }
          }
        });

        form.addEventListener('submit', (e) => {
          e.preventDefault();
          submitted = true;
          persist();
          render();
          const banner = container.querySelector('.quiz-score-banner');
          if (banner) {
            banner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        });
      }

      const retakeBtn = container.querySelector('#quiz-retake-btn');
      if (retakeBtn) {
        retakeBtn.addEventListener('click', () => {
          selections = {};
          submitted = false;
          persist();
          render();
          container.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    }

    render();
  };
})(window);
