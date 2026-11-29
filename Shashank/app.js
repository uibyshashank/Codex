const input = document.querySelector('#feedback-input');
const lineCount = document.querySelector('#line-count');
const errorMessage = document.querySelector('#error-message');
const results = document.querySelector('#results');
const emptyState = document.querySelector('#empty-state');

const sampleFeedback = [
  'Maya: The main button gets lost on this page',
  'Leo: I had to hunt around to find the primary action',
  'Priya: Can the CTA stand out more?',
  'Maya: The small text is tough to read on my phone',
  'Noah: Body copy feels too tiny on mobile',
  'The mobile text could use a larger size',
  'Leo: I love how calm the color palette feels',
  'Priya: The new illustration is lovely'
];

const stopWords = new Set(['a','an','and','are','as','at','be','but','by','can','could','do','for','from','get','gets','had','has','have','i','in','is','it','its','just','little','looks','my','of','on','or','our','page','please','really','the','this','to','too','we','with','would']);
const synonyms = new Map([
  ['button','action'],['cta','action'],['primary','main'],['find','locate'],['hunt','locate'],['lost','locate'],
  ['tiny','small'],['size','sizing'],['text','copy'],['read','readability'],['readable','readability'],['tough','difficult'],
  ['phone','mobile'],['screen','mobile'],['standout','visible'],['stand','visible'],['larger','large'],['bigger','large'],
  ['feels','feel'],['felt','feel'],['lovely','beautiful'],['love','positive'],['calm','positive'],['nice','positive']
]);

function parseComments(raw) {
  return raw.split(/\r?\n/).map(line => line.trim()).filter(Boolean).map((line, index) => {
    const match = line.match(/^([^:]{1,40}):\s*(.+)$/);
    return { id: index, reviewer: match ? match[1].trim() : 'Reviewer not specified', text: match ? match[2].trim() : line };
  }).filter(item => item.text);
}

function terms(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/)
    .map(word => synonyms.get(word) || word)
    .filter(word => word.length > 2 && !stopWords.has(word));
}

function similarity(a, b) {
  const left = new Set(terms(a));
  const right = new Set(terms(b));
  if (!left.size || !right.size) return 0;
  const intersection = [...left].filter(word => right.has(word)).length;
  const containment = intersection / Math.min(left.size, right.size);
  const jaccard = intersection / (left.size + right.size - intersection);
  return Math.max(jaccard, containment * 0.72);
}

function groupComments(comments) {
  const groups = [];
  comments.forEach(comment => {
    let bestGroup = null;
    let bestScore = 0.34;
    for (const group of groups) {
      const score = Math.max(...group.comments.map(existing => similarity(comment.text, existing.text)));
      if (score > bestScore) { bestScore = score; bestGroup = group; }
    }
    if (bestGroup) bestGroup.comments.push(comment);
    else groups.push({ comments: [comment] });
  });
  return groups.map(group => ({ ...group, summary: suggestSummary(group.comments) }));
}

function suggestSummary(comments) {
  if (comments.length === 1) return comments[0].text;
  const counts = new Map();
  comments.forEach(comment => new Set(terms(comment.text)).forEach(word => counts.set(word, (counts.get(word) || 0) + 1)));
  const common = [...counts].filter(([, count]) => count >= 2).sort((a,b) => b[1] - a[1]).map(([word]) => word);
  if (common.includes('action') || common.includes('locate') || common.includes('visible')) return 'Make the primary action easier to find';
  if (common.includes('mobile') || common.includes('readability') || common.includes('small') || common.includes('sizing')) return 'Improve text readability on mobile';
  if (common.length) return `Revisit ${common.slice(0, 3).join(', ')}`;
  return 'Related feedback to review';
}

function renderGroups(groups) {
  results.replaceChildren();
  const header = document.createElement('div');
  header.className = 'results-top';
  header.innerHTML = `<div><div class="results-kicker">02 &nbsp; THE COMMON THREADS</div><h2 class="results-title">${groups.length} ${groups.length === 1 ? 'group' : 'groups'} to review</h2></div><button class="copy-button" type="button"><span aria-hidden="true">▢</span> Copy summary</button>`;
  results.append(header);
  const list = document.createElement('div');
  list.className = 'group-list';
  groups.forEach((group, index) => {
    const card = document.createElement('article');
    card.className = 'group-card';
    const head = document.createElement('div');
    head.className = 'group-card-head';
    head.innerHTML = `<span class="group-label">THEME ${String(index + 1).padStart(2, '0')}</span><span class="count-pill">${group.comments.length} ${group.comments.length === 1 ? 'comment' : 'comments'}</span>`;
    const summary = document.createElement('input');
    summary.className = 'summary-input';
    summary.setAttribute('aria-label', `Suggested summary for theme ${index + 1}`);
    summary.value = group.summary;
    summary.dataset.summary = 'true';
    const originals = document.createElement('div');
    originals.className = 'original-list';
    group.comments.forEach(comment => {
      const row = document.createElement('div');
      row.className = 'original';
      const tag = document.createElement('span');
      tag.className = `reviewer-tag${comment.reviewer === 'Reviewer not specified' ? ' anonymous' : ''}`;
      tag.textContent = comment.reviewer;
      row.append(tag, document.createTextNode(comment.text));
      originals.append(row);
    });
    card.append(head, summary, originals);
    list.append(card);
  });
  results.append(list);
  const bottom = document.createElement('div');
  bottom.className = 'results-bottom';
  bottom.innerHTML = '<span>Original notes stay attached to each theme.</span><span>✳ &nbsp; Review before sharing</span>';
  results.append(bottom);
  header.querySelector('.copy-button').addEventListener('click', copySummary);
}

function copySummary() {
  const cards = [...results.querySelectorAll('.group-card')];
  const text = cards.map((card, index) => {
    const summary = card.querySelector('[data-summary]').value.trim();
    const comments = [...card.querySelectorAll('.original')].map(row => {
      const reviewer = row.querySelector('.reviewer-tag').textContent;
      const content = row.lastChild.textContent;
      return `  - ${reviewer}: ${content}`;
    });
    return `${index + 1}. ${summary} (${comments.length} ${comments.length === 1 ? 'comment' : 'comments'})\n${comments.join('\n')}`;
  }).join('\n\n');
  const copied = () => {
    const button = results.querySelector('.copy-button');
    button.innerHTML = '<span aria-hidden="true">✓</span> Copied';
    window.setTimeout(() => { if (button.isConnected) button.innerHTML = '<span aria-hidden="true">▢</span> Copy summary'; }, 1800);
  };
  const fallbackCopy = () => {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.append(field);
    field.select();
    const succeeded = document.execCommand('copy');
    field.remove();
    if (succeeded) copied();
    else showError('Copying was blocked by your browser. You can select and copy the summaries manually.');
  };
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(copied).catch(fallbackCopy);
  else fallbackCopy();
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
}

input.addEventListener('input', () => {
  const count = input.value.split(/\r?\n/).filter(line => line.trim()).length;
  lineCount.textContent = `${count} ${count === 1 ? 'comment' : 'comments'}`;
  errorMessage.hidden = true;
});

document.querySelector('#sample-button').addEventListener('click', () => {
  input.value = sampleFeedback.join('\n');
  input.dispatchEvent(new Event('input'));
});

document.querySelector('#group-button').addEventListener('click', () => {
  const comments = parseComments(input.value);
  if (!comments.length) { showError('Add at least one comment before grouping feedback.'); input.focus(); return; }
  errorMessage.hidden = true;
  renderGroups(groupComments(comments));
  emptyState.hidden = true;
  results.hidden = false;
});
