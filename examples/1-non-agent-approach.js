const { Gemini } = require('@google/adk');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

// NON-AGENT APPROACH: Simple LLM without tools or planning
// This is just a basic chatbot that can only answer based on its training data

async function nonAgentApproach() {
  console.log('\n🔴 NON-AGENT APPROACH (Simple LLM)\n');
  console.log('=' .repeat(60));
  
  const llm = new Gemini({
    model: 'gemini-2.0-flash-exp',
  });

  // Task: Get weather information
  const userQuery = "What's the weather like in New York right now?";
  console.log(`\nUser: ${userQuery}\n`);

  try {
    const response = await llm.generate({
      prompt: userQuery,
    });

    console.log(`LLM Response: ${response.text}\n`);
    console.log('❌ LIMITATION: The LLM cannot access real-time data!');
    console.log('   It can only provide general information or admit it cannot help.\n');
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Another example: Multi-step task
async function nonAgentMultiStep() {
  console.log('\n🔴 NON-AGENT: Multi-step Task\n');
  console.log('=' .repeat(60));
  
  const llm = new Gemini({
    model: 'gemini-2.0-flash-exp',
  });

  const task = "Find the latest news about AI, summarize it, and save it to a file";
  console.log(`\nUser: ${task}\n`);

  try {
    const response = await llm.generate({
      prompt: task,
    });

    console.log(`LLM Response: ${response.text}\n`);
    console.log('❌ LIMITATIONS:');
    console.log('   - Cannot actually search the web');
    console.log('   - Cannot save files');
    console.log('   - Cannot break down and execute steps');
    console.log('   - Just provides instructions, not actions\n');
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Run examples
async function main() {
  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║         NON-AGENT APPROACH DEMONSTRATION                   ║');
  console.log('║  (Traditional LLM without tools or autonomous actions)     ║');
  console.log('╚════════════════════════════════════════════════════════════╝');

  await nonAgentApproach();
  console.log('\n' + '-'.repeat(60) + '\n');
  await nonAgentMultiStep();
  
  console.log('\n' + '='.repeat(60));
  console.log('💡 KEY INSIGHT: Non-agents can only TALK about doing things,');
  console.log('   they cannot actually DO things!\n');
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = { nonAgentApproach, nonAgentMultiStep };
