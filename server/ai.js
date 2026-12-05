const fs = require('fs');
const path = require('path');
const { getKey, invalidateKey } = require('./keygen');

const ROOT = path.resolve(__dirname, '..');

function modelFromNotes() {
  const notes = fs.readFileSync(path.join(ROOT, 'NOTES.md'), 'utf8');
  return notes.match(/^OpenAI model:\s*(\S+)/m)?.[1] || 'gpt-5.6-luna';
}

function brief() {
  return fs.readFileSync(path.join(ROOT, 'BRIEF.md'), 'utf8');
}

async function ask(message, key, model) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, messages: [{ role: 'system', content: brief() }, { role: 'user', content: message }] })
  });
  const body = await response.json().catch(() => ({}));
  return { response, body };
}

async function answer(message) {
  const model = modelFromNotes();
  let key = await getKey();
  let result = await ask(message, key, model);
  if (result.response.status === 401) {
    invalidateKey();
    key = await getKey();
    result = await ask(message, key, model);
  }
  if (!result.response.ok) {
    throw Object.assign(new Error(result.body?.error?.message || 'The AI could not answer right now.'), {
      fix: 'Check the OpenAI model access and the server configuration.'
    });
  }
  return result.body?.choices?.[0]?.message?.content || 'I do not know yet. Please check an official local safety source.';
}

function safeError(error) {
  return { error: { message: error?.message || 'The AI could not answer right now.', fix: error?.fix || 'Check the internet and try again.' } };
}

module.exports = { answer, safeError };
