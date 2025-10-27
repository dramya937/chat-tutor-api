// Very small in-memory store to simulate session & memory functionality.
const sessions = {};
const memories = {}; // sessionId -> [strings]

exports.createSession = (sessionId, meta) => {
  sessions[sessionId] = { meta, history: [] };
  memories[sessionId] = [];
};

exports.getSession = (sessionId) => {
  return sessions[sessionId] || null;
};

exports.appendSessionHistory = (sessionId, item) => {
  if (!sessions[sessionId]) sessions[sessionId] = { history: [] };
  sessions[sessionId].history.push(item);
};

exports.addMemory = (sessionId, text) => {
  if (!memories[sessionId]) memories[sessionId] = [];
  memories[sessionId].push(text);
};

exports.getRelevantMemories = (sessionId, query, k=3) => {
  // For demo, return last k memories containing any word from query (naive)
  const mems = memories[sessionId] || [];
  if (mems.length === 0) return [];
  const qwords = (query || '').toLowerCase().split(/\s+/).filter(Boolean);
  const matched = mems.filter(m => qwords.some(w => m.toLowerCase().includes(w)));
  return matched.slice(-k);
};
