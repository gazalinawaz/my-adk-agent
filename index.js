const { LlmAgent } = require('@google/adk');
require('dotenv').config();

// Create a simple agent
const agent = new LlmAgent({
  model: 'gemini-2.5-flash',
  systemInstruction: `You are a helpful assistant that can answer questions and help with tasks.`,
});

// Function to run the agent
async function runAgent(userPrompt) {
  console.log('\n🤖 Agent starting...\n');
  console.log(`User: ${userPrompt}\n`);
  
  try {
    const result = await agent.runAsync(userPrompt);
    const output = result.output || result.text || JSON.stringify(result);
    console.log(`Agent: ${output}\n`);
    return result;
  } catch (error) {
    console.error('Error running agent:', error.message);
    console.error('Full error:', error);
    throw error;
  }
}

// Main execution
async function main() {
  const prompt = process.argv[2] || 'Hello! What can you help me with?';
  await runAgent(prompt);
}

// Run if called directly
if (require.main === module) {
  main().catch(console.error);
}

module.exports = { agent, runAgent };
