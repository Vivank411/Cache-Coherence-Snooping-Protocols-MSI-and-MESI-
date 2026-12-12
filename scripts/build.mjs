import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

function assertFileExists(relPath) {
  const full = path.join(rootDir, relPath);
  if (!fs.existsSync(full)) {
    throw new Error(`Missing required file: ${relPath}`);
  }
  return full;
}

function validateQuizJson(relPath) {
  const full = assertFileExists(relPath);
  const data = JSON.parse(fs.readFileSync(full, 'utf8'));
  if (!Array.isArray(data.questions) || data.questions.length !== 10) {
    throw new Error(`${relPath} must contain exactly 10 questions.`);
  }
  data.questions.forEach((q, idx) => {
    if (!q.question || !q.answers || !q.correctAnswer || !q.explanations) {
      throw new Error(`${relPath} question ${idx + 1} is missing required fields.`);
    }
    if (!q.answers[q.correctAnswer]) {
      throw new Error(`${relPath} question ${idx + 1} has invalid correctAnswer.`);
    }
  });
}

function validatePortalHtml() {
  const html = fs.readFileSync(assertFileExists('index.html'), 'utf8');
  const expectedSidebar = [
    'Aim',
    'Theory',
    'Pretest',
    'Procedure',
    'Simulation',
    'Posttest',
    'References',
    'Contributors',
    'Feedback',
  ];

  const matches = [...html.matchAll(/class="sidebar-link[^"]*">([^<]+)<\/a>/g)].map((m) => m[1].trim());
  if (JSON.stringify(matches) !== JSON.stringify(expectedSidebar)) {
    throw new Error(`Sidebar order mismatch. Found: ${JSON.stringify(matches)}`);
  }

  const forbidden = ['Autoencoder', 'PyTorch', 'Fashion-MNIST'];
  for (const term of forbidden) {
    if (html.toLowerCase().includes(term.toLowerCase())) {
      throw new Error(`Forbidden template term "${term}" found in index.html`);
    }
  }
}

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

function build() {
  [
    'index.html',
    'experiment-descriptor.json',
    'css/vlabs.css',
    'assets/images/vlabs-color-small-moe.jpg',
    'assets/images/favicon.ico',
    'js/content-data.js',
    'js/diagrams.js',
    'js/quiz.js',
    'js/feedback.js',
    'js/app.js',
    'experiment/experiment-name.md',
    'experiment/aim.md',
    'experiment/theory.md',
    'experiment/procedure.md',
    'experiment/references.md',
    'experiment/contributors.md',
    'experiment/simulation/index.html',
    'experiment/simulation/css/main.css',
    'experiment/simulation/js/main.js',
    'experiment/simulation/js/protocol.js',
  ].forEach(assertFileExists);

  validateQuizJson('experiment/pretest.json');
  validateQuizJson('experiment/posttest.json');
  validatePortalHtml();

  fs.rmSync(distDir, { recursive: true, force: true });
  fs.mkdirSync(distDir, { recursive: true });

  fs.copyFileSync(path.join(rootDir, 'index.html'), path.join(distDir, 'index.html'));
  copyRecursive(path.join(rootDir, 'assets'), path.join(distDir, 'assets'));
  copyRecursive(path.join(rootDir, 'css'), path.join(distDir, 'css'));
  copyRecursive(path.join(rootDir, 'js'), path.join(distDir, 'js'));
  copyRecursive(path.join(rootDir, 'experiment'), path.join(distDir, 'experiment'));

  console.log('Validation & production build succeeded -> dist/');
}

build();
