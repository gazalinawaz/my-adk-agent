const { LlmAgent } = require('@google/adk');

// Create and export the agent
const myAgent = new LlmAgent({
  name: 'my_adk_agent',
  model: 'gemini-2.5-flash',
  systemInstruction: `You are a helpful AI assistant that can answer questions and help with tasks. 
Be concise, accurate, and friendly in your responses.`,
});

module.exports = myAgent;
