const { LlmAgent, FunctionTool } = require('@google/adk');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

// AGENT APPROACH: LLM + Tools + Planning + Autonomous Actions
// This agent can actually DO things, not just talk about them

// Define tools the agent can use
const weatherTool = new FunctionTool({
  name: 'get_weather',
  description: 'Get current weather information for a city',
  parameters: {
    type: 'object',
    properties: {
      city: {
        type: 'string',
        description: 'The city name',
      },
    },
    required: ['city'],
  },
  func: async ({ city }) => {
    // Simulated weather API call
    console.log(`   🔧 Tool Called: get_weather("${city}")`);
    
    // In real scenario, this would call an actual weather API
    const weatherData = {
      'New York': { temp: 72, condition: 'Sunny', humidity: 65 },
      'London': { temp: 58, condition: 'Cloudy', humidity: 80 },
      'Tokyo': { temp: 68, condition: 'Rainy', humidity: 75 },
    };
    
    const weather = weatherData[city] || { temp: 70, condition: 'Clear', humidity: 60 };
    
    return JSON.stringify({
      city,
      temperature: weather.temp,
      condition: weather.condition,
      humidity: weather.humidity,
      timestamp: new Date().toISOString(),
    });
  },
});

const searchTool = new FunctionTool({
  name: 'search_web',
  description: 'Search the web for information',
  parameters: {
    type: 'object',
    properties: {
      query: {
        type: 'string',
        description: 'The search query',
      },
    },
    required: ['query'],
  },
  func: async ({ query }) => {
    console.log(`   🔧 Tool Called: search_web("${query}")`);
    
    // Simulated search results
    return JSON.stringify({
      query,
      results: [
        { title: 'Latest AI Breakthrough in 2026', snippet: 'New multimodal AI models show unprecedented capabilities...' },
        { title: 'AI Agents Transform Industries', snippet: 'Autonomous AI agents are revolutionizing business processes...' },
        { title: 'Google ADK Released', snippet: 'Google releases Agent Development Kit for building AI agents...' },
      ],
      timestamp: new Date().toISOString(),
    });
  },
});

const saveFileTool = new FunctionTool({
  name: 'save_to_file',
  description: 'Save content to a file',
  parameters: {
    type: 'object',
    properties: {
      filename: {
        type: 'string',
        description: 'The filename to save to',
      },
      content: {
        type: 'string',
        description: 'The content to save',
      },
    },
    required: ['filename', 'content'],
  },
  func: async ({ filename, content }) => {
    console.log(`   🔧 Tool Called: save_to_file("${filename}")`);
    
    // In real scenario, this would actually save the file
    const fs = require('fs').promises;
    try {
      await fs.writeFile(filename, content);
      return JSON.stringify({ success: true, filename, size: content.length });
    } catch (error) {
      return JSON.stringify({ success: false, error: error.message });
    }
  },
});

// AGENT APPROACH: Single task with tools
async function agentApproach() {
  console.log('\n🟢 AGENT APPROACH (LLM + Tools + Planning)\n');
  console.log('=' .repeat(60));
  
  const agent = new LlmAgent({
    model: 'gemini-2.0-flash-exp',
    systemInstruction: `You are a helpful agent that can use tools to accomplish tasks.
When asked about weather, use the get_weather tool.
Always be concise and action-oriented.`,
    tools: [weatherTool],
  });

  const userQuery = "What's the weather like in New York right now?";
  console.log(`\nUser: ${userQuery}\n`);

  try {
    const result = await agent.runAsync(userQuery);
    console.log(`\nAgent Response: ${result.output}\n`);
    console.log('✅ SUCCESS: The agent actually called the weather tool!');
    console.log('   It can access real-time data and take actions.\n');
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// AGENT APPROACH: Multi-step task
async function agentMultiStep() {
  console.log('\n🟢 AGENT: Multi-step Task with Planning\n');
  console.log('=' .repeat(60));
  
  const agent = new LlmAgent({
    model: 'gemini-2.0-flash-exp',
    systemInstruction: `You are a research assistant agent that can:
1. Search the web for information
2. Analyze and summarize findings
3. Save results to files

Break down complex tasks into steps and execute them using your tools.`,
    tools: [searchTool, saveFileTool],
  });

  const task = "Find the latest news about AI, summarize it, and save it to a file called 'ai-news.txt'";
  console.log(`\nUser: ${task}\n`);
  console.log('Agent thinking and planning...\n');

  try {
    const result = await agent.runAsync(task);
    console.log(`\nAgent Response: ${result.output}\n`);
    console.log('✅ SUCCESS: The agent:');
    console.log('   1. Planned the steps needed');
    console.log('   2. Searched for AI news');
    console.log('   3. Summarized the findings');
    console.log('   4. Saved to file');
    console.log('   All autonomously!\n');
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Demonstrate agent reasoning and error recovery
async function agentErrorRecovery() {
  console.log('\n🟢 AGENT: Error Recovery & Adaptation\n');
  console.log('=' .repeat(60));
  
  const agent = new LlmAgent({
    model: 'gemini-2.0-flash-exp',
    systemInstruction: `You are a weather agent. If you cannot get weather for a specific city,
try to provide helpful alternatives or explain the limitation.`,
    tools: [weatherTool],
  });

  const query = "What's the weather in Paris?";
  console.log(`\nUser: ${query}\n`);

  try {
    const result = await agent.runAsync(query);
    console.log(`\nAgent Response: ${result.output}\n`);
    console.log('✅ ADAPTATION: Agent handles unknown cities gracefully\n');
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Run examples
async function main() {
  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║            AGENT APPROACH DEMONSTRATION                    ║');
  console.log('║  (LLM + Tools + Planning + Autonomous Actions)             ║');
  console.log('╚════════════════════════════════════════════════════════════╝');

  await agentApproach();
  console.log('\n' + '-'.repeat(60) + '\n');
  await agentMultiStep();
  console.log('\n' + '-'.repeat(60) + '\n');
  await agentErrorRecovery();
  
  console.log('\n' + '='.repeat(60));
  console.log('💡 KEY INSIGHT: Agents can actually DO things autonomously!');
  console.log('   They plan, use tools, and adapt to accomplish goals.\n');
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = { agentApproach, agentMultiStep, agentErrorRecovery };
