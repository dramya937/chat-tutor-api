// Mock OpenAI client for demo purposes.
// Replace with real OpenAI API calls in production.

exports.ask = async ({ system, prompt }) => {
  // Simple deterministic reply for demo
  const reply = [
    "Short summary: This is a demo explanation.",
    "Steps:",
    "1) Read the question.",
    "2) Apply knowledge.",
    "Final: Demo answer."
  ].join('\n');
  return Promise.resolve(reply);
};
