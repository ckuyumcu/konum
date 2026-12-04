'use strict';
const services = {
  Perplexity: ['https://www.perplexity.ai/', 'Open a new Incognito session. Before you send, verify the “You’re incognito” indicator in Perplexity.'],
  Kimi: ['https://www.kimi.com/', 'Konumos has not verified a history-free mode for Kimi. Your conversation may stay in normal account history.'],
  Gemini: ['https://gemini.google.com/app', 'If your account offers Temporary Chat, open it and verify its indicator before sending.'],
  Grok: ['https://grok.com/', 'If available, start a Private Chat and verify its indicator before sending.'],
  ChatGPT: ['https://chatgpt.com/', 'Start a Temporary Chat and verify its indicator before sending.'],
  Claude: ['https://claude.ai/new', 'Outside projects, look for Incognito chat and verify its indicator before sending.'],
  'Codex CLI': ['https://github.com/ckuyumcu/konumos-private', 'Use the included codex_private.py launcher with your installed Codex CLI. Its ephemeral option applies to that CLI run.']
};
const field = id => document.getElementById(id);
const promptBox = field('prompt'), reply = field('reply'), service = field('service'), ack = field('ack');
const answers = new Map(), drafts = new Map();
let current = service.value, generation = 0;
function say(text) { field('status').textContent = text; }
function selectService() {
  drafts.set(current, reply.value);
  current = service.value;
  reply.value = drafts.get(current) || '';
  const [url, mode] = services[current];
  field('mode').textContent = mode;
  field('open').href = url;
  field('open').textContent = current === 'Codex CLI' ? 'Get the CLI launcher ↗' : 'Open ' + current + ' ↗';
  ack.checked = false;
  say('');
}
function render() {
  field('results').replaceChildren();
  for (const [name, text] of answers) {
    const article = document.createElement('article');
    const title = document.createElement('h3');
    const response = document.createElement('p');
    title.textContent = name;
    response.textContent = text;
    article.append(title, response);
    field('results').append(article);
  }
}
function lockPrompt() { promptBox.readOnly = true; field('example').disabled = true; }
function ready() {
  if (!promptBox.value.trim()) { say('Enter a question first.'); promptBox.focus(); return false; }
  if (!ack.checked) { say('Check the session history notice first.'); ack.focus(); return false; }
  return true;
}
field('example').onclick = () => { promptBox.value = 'A fictional shop accepts unopened returns within 14 days of delivery. A customer asks for approval on day 18. Write a short customer support reply.'; promptBox.focus(); };
service.onchange = selectService;
field('copy').onclick = async () => {
  if (!ready()) return;
  const version = generation, name = current;
  try { await navigator.clipboard.writeText(promptBox.value.trim()); if (generation === version && current === name) { lockPrompt(); say('Copied. Review your question in the assistant before sending.'); } }
  catch { if (generation === version && current === name) { promptBox.focus(); promptBox.select(); say('Copy the selected question using your device controls.'); } }
};
field('record').onclick = () => {
  if (!ready()) return;
  if (!reply.value.trim()) { say('Paste a reply first.'); reply.focus(); return; }
  lockPrompt(); answers.set(current, reply.value.trim()); drafts.delete(current); reply.value = ''; render(); say(current + ' reply saved in this tab.');
};
field('clear').onclick = () => {
  generation++; answers.clear(); drafts.clear(); reply.value = ''; promptBox.value = ''; promptBox.readOnly = false; field('example').disabled = false;
  service.selectedIndex = 0; selectService(); render(); say('Workspace cleared. Your device clipboard is managed separately.');
};
selectService();