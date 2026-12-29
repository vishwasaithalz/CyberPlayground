// Learning checkpoints run locally. Scores are practice records, not credentials.
const q = (prompt, choices, answer, explanation) => ({ prompt, choices, answer, explanation });
const verify = q('How should you verify an unexpected urgent request?', ['Use the message link', 'Use a known independent contact channel', 'Trust the displayed name'], 1, 'Known contact details avoid relying on the sender to verify their own claim.');
const preserve = q('What should happen to evidence during an incident?', ['Delete it immediately', 'Publish all logs', 'Preserve it under the incident response process'], 2, 'Controlled evidence handling supports investigation without exposing sensitive data.');
const unique = q('Which account practice limits password reuse risk?', ['One password everywhere', 'A unique manager-generated password per account', 'Adding the current year'], 1, 'Unique passwords prevent one leaked password from unlocking other accounts.');
const mfa = q('What does MFA provide?', ['An additional authentication factor', 'A replacement for all updates', 'Proof that every login is safe'], 0, 'MFA adds a factor, but sessions and recovery methods still need protection.');
const dom = q('Which API displays plain user input safely as text?', ['innerHTML', 'eval', 'textContent'], 2, 'textContent inserts text without interpreting it as markup or JavaScript.');
const rich = q('What if the application needs user-supplied rich HTML?', ['Trust all tags', 'Use a maintained allowlist sanitizer', 'Remove only the word script'], 1, 'Rich HTML needs context-appropriate sanitization; a word blacklist is insufficient.');
const context = q('Does one passing security check prove the entire app is safe?', ['Yes', 'Only on desktop', 'No, interpret it in application context'], 2, 'A single control or score cannot establish overall security.');

export const quizzes = {
  headers: [q('What is Content Security Policy used for?', ['Controlling permitted browser resources', 'Encrypting a database', 'Assigning IP addresses'], 0, 'CSP restricts resource loading and execution according to the configured policy.'), q('What does X-Content-Type-Options: nosniff request?', ['Hide the hostname', 'Disable MIME sniffing', 'Delete cookies'], 1, 'nosniff asks browsers to respect the declared content type.'), context],
  entropy: [unique, mfa, q('Which input belongs in a public practice lab?', ['Your bank password', 'A shared company secret', 'A fictional example'], 2, 'Practice with made-up inputs, even when a tool says it runs locally.')],
  input: [dom, rich, context],
  network: [q('Can approximate IP geolocation identify a particular person?', ['Yes, always', 'No', 'Only with IPv6'], 1, 'ISP, proxy and VPN locations are not verified personal addresses.'), q('What can affect a browser speed-test result?', ['Wi-Fi and test endpoint conditions', 'Only the advertised plan', 'Nothing'], 0, 'A measurement reflects the current path and conditions, not a guaranteed service rate.'), q('When should a diagnostic contact a third-party provider?', ['Automatically in the background', 'Whenever a page is scrolled', 'After the user starts the disclosed check'], 2, 'A deliberate action gives the user control over network requests and data use.')],
  phishing: [verify, q('Does HTTPS prove a login page belongs to the expected company?', ['Yes', 'No', 'Only if it has a logo'], 1, 'HTTPS protects transport to a domain, including a lookalike domain.'), q('What should you do with a suspected phishing message?', ['Forward it broadly', 'Reply with credentials', 'Report it using the approved channel'], 2, 'Report suspicious messages without spreading links or disclosing credentials.')],
  xss: [dom, rich, context],
  sqli: [q('How should SQL values be supplied?', ['Concatenate user text', 'Use driver-supported parameters', 'Hide the query in JavaScript'], 1, 'Bound parameters keep data separate from SQL structure.'), q('Does hiding database errors fix injection?', ['Yes', 'Only on weekends', 'No'], 2, 'Hiding errors does not repair unsafe query construction.'), context],
  password: [unique, mfa, q('What else should you review after a credential leak?', ['Active sessions and sign-in history', 'Only the profile picture', 'Nothing'], 0, 'Session review and revocation can help contain access that already occurred.')],
  weak: [unique, mfa, q('Should you reuse a published example password?', ['Yes, if it is long', 'No', 'Yes, with a symbol'], 1, 'Public examples are known to everyone; generate a new unique password instead.')],
  malware: [q('An unknown sender offers an executable codec. What next?', ['Run as administrator', 'Disable antivirus', 'Avoid running it and verify the official source'], 2, 'An unsolicited executable and an unverified publisher are warning signs.'), verify, preserve],
  virus: [q('What interrupts the simulated spread between hosts?', ['Isolating affected hosts and shared access', 'Sharing more files', 'Deleting logs'], 0, 'Containment reduces further exposure while responders investigate.'), preserve, q('Does this browser lab infect real machines?', ['Yes', 'No, it uses fictional local state', 'Only Windows'], 1, 'The visualizer models a response; it does not access or infect real hosts.')],
  ransomware: [q('What is an immediate response to suspected active ransomware?', ['Pay immediately', 'Isolate and contact incident response', 'Erase backups'], 1, 'Containment and coordinated response help limit impact.'), q('Which preparation supports recovery?', ['Untested online-only copies', 'A payment wallet', 'Tested backups isolated from affected systems'], 2, 'Backups need restore testing and protection from the same incident.'), preserve],
  social: [verify, q('Should an unsolicited IT caller receive your password?', ['No', 'Yes, if urgent', 'Yes, if caller ID matches'], 0, 'Verify through known support channels and never disclose a password to a caller.'), q('An unfamiliar visitor asks you to hold a secure door. What next?', ['Let them follow', 'Follow badge or visitor verification procedure', 'Give them your badge'], 1, 'Physical access controls also need independent verification.')],
  leak: [q('A sensitive bucket is publicly readable. What comes first?', ['Restrict access and initiate incident review', 'Disable logs', 'Rename the files'], 0, 'Contain the exposure and assess its scope through the response process.'), q('Does encryption at rest prevent permitted public reads?', ['Yes', 'Only for large files', 'No'], 2, 'Access policy determines who can read through the service.'), preserve]
};

export function gradeQuiz(id, answers) {
  const bank = quizzes[id];
  if (!bank) throw new Error('Unknown quiz');
  if (!Array.isArray(answers) || answers.length !== bank.length || answers.some((a, i) => !Number.isInteger(a) || a < 0 || a >= bank[i].choices.length)) throw new Error('Answer all three questions first.');
  const correct = bank.map((question, i) => question.answer === answers[i]);
  return { score: correct.filter(Boolean).length, total: bank.length, correct };
}

export function mountQuiz(container, id) {
  const bank = quizzes[id];
  if (!bank) return;
  const make = (tag, text) => { const node = document.createElement(tag); if (text) node.textContent = text; return node; };
  const form = make('form'); form.className = 'learning-quiz';
  form.append(make('h3', 'Lab checkpoint · 3 questions'));
  form.append(make('p', 'Practice locally. Answer every question, review feedback, then retry.'));
  const previous = make('p');
  try { const saved = JSON.parse(localStorage.getItem('cyberplayground-quiz-' + id)); if (Number.isInteger(saved?.score) && saved.score >= 0 && saved.score <= 3) previous.textContent = `Last score: ${saved.score}/3`; } catch { /* Storage is optional. */ }
  form.append(previous);
  const feedback = [];
  bank.forEach((question, i) => {
    const field = make('fieldset'); field.append(make('legend', `${i + 1}. ${question.prompt}`));
    question.choices.forEach((choice, j) => {
      const label = make('label'); const input = make('input');
      input.type = 'radio'; input.name = `${id}-${i}`; input.value = String(j); input.required = true;
      label.append(input, document.createTextNode(choice)); field.append(label);
    });
    const note = make('p'); feedback.push(note); field.append(note); form.append(field);
  });
  const submit = make('button', 'Check answers'); submit.type = 'submit';
  const retry = make('button', 'Retry'); retry.type = 'reset';
  const status = make('p'); status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
  form.append(submit, retry, status);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const answers = bank.map((_, i) => { const chosen = form.querySelector(`input[name="${id}-${i}"]:checked`); return chosen ? Number(chosen.value) : null; });
    try {
      const result = gradeQuiz(id, answers);
      feedback.forEach((note, i) => { note.textContent = `${result.correct[i] ? 'Correct.' : 'Review.'} ${bank[i].explanation}`; });
      status.textContent = `${result.score}/${result.total} correct. ${result.score === result.total ? 'Checkpoint passed.' : 'Review the explanations and retry.'}`;
      try { localStorage.setItem('cyberplayground-quiz-' + id, JSON.stringify({ score: result.score, version: 1 })); previous.textContent = `Last score: ${result.score}/3`; } catch { status.textContent += ' Storage unavailable; score is for this session.'; }
    } catch (error) { status.textContent = error.message; }
  });
  form.addEventListener('reset', () => { feedback.forEach(note => { note.textContent = ''; }); status.textContent = 'Ready to retry.'; });
  container.replaceChildren(form);
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-quiz-lab]').forEach(node => mountQuiz(node, node.dataset.quizLab));
  document.addEventListener('cyberlab:render', event => {
    if (!quizzes[event.detail]) return;
    const node = document.createElement('section'); document.querySelector('#labBody').append(node); mountQuiz(node, event.detail);
  });
}
