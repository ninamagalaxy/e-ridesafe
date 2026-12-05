const { answer, safeError } = require('../server/ai');
const { toKeyErrorResponse } = require('../server/keygen');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: 'That route was not found.' } });
  }
  try {
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    if (!message) {
      return res.status(400).json({ error: { message: 'Please enter a question.', fix: 'Send a non-empty message.' } });
    }
    return res.status(200).json({ answer: await answer(message) });
  } catch (error) {
    return res.status(502).json(error?.fix ? toKeyErrorResponse(error) : safeError(error));
  }
};
