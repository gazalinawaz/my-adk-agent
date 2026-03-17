const { LlmAgent } = require('@google/adk');

// Simple agent export
module.exports = new LlmAgent({
  name: 'MyAgent',
  model: 'gemini-2.5-flash',
  systemInstruction: 'You are a helpful AI assistant.',
});
