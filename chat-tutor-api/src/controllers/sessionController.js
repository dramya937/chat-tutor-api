const { v4: uuidv4 } = require('uuid');
const openaiClient = require('../services/openaiClient');
const memoryService = require('../services/memoryService');

// Start a session: returns sessionId
exports.startSession = (req, res) => {
  const { userId } = req.body || {};
  const sessionId = uuidv4();
  memoryService.createSession(sessionId, { userId: userId || 'guest', createdAt: Date.now() });
  res.json({ sessionId, message: 'Session started' });
};

// Query a session: call mock OpenAI and return response
exports.querySession = async (req, res) => {
  const { sessionId } = req.params;
  const { query, mode } = req.body || {};
  if (!query) return res.status(400).json({ error: 'query is required' });

  const session = memoryService.getSession(sessionId);
  const memories = memoryService.getRelevantMemories(sessionId, query, 3);

  // Build a demo prompt (server-side)
  const systemPrompt = `You are ChatTutor, a helpful tutor.`;
  const userPrompt = `Task: ${mode || 'explain'}\nQuestion: ${query}\nMemories: ${memories.join(' | ')}`;

  // Use the mock OpenAI client
  const reply = await openaiClient.ask({ system: systemPrompt, prompt: userPrompt });

  // Append to session history
  memoryService.appendSessionHistory(sessionId, { query, reply, timestamp: Date.now() });

  res.json({ reply });
};

// Generate a simple quiz (mock)
exports.generateQuiz = async (req, res) => {
  const { topics, num_questions } = req.body || {};
  const n = num_questions || 3;
  // For demo, return n simple MCQs about topics
  const questions = [];
  for (let i=0;i<n;i++) {
    questions.push({
      id: `q${i+1}`,
      type: 'mcq',
      prompt: `Sample question ${i+1} about ${topics ? topics.join(', ') : 'general topics'}.`,
      choices: ['A','B','C','D'],
      correct_answer: 0,
      explanation: 'This is a demo explanation.'
    });
  }
  res.json({ quiz: { id: `quiz-${Date.now()}`, questions } });
};
