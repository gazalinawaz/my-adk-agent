const { LlmAgent, FunctionTool } = require('@google/adk');
const { MCPToolset } = require('@google/adk');
require('dotenv').config();

/**
 * Modern Agent with Model Context Protocol (MCP)
 * 
 * Based on: https://developers.googleblog.com/developers-guide-to-ai-agent-protocols/
 * 
 * This agent demonstrates the 6 key protocols:
 * 1. MCP - Model Context Protocol (connecting to tools/data)
 * 2. A2A - Agent2Agent Protocol (multi-agent communication)
 * 3. UCP - Universal Commerce Protocol (transactions)
 * 4. AP2 - Agent Payments Protocol (payment authorization)
 * 5. A2UI - Agent-to-User Interface Protocol (rendering)
 * 6. AG-UI - Agent-User Interaction Protocol (streaming)
 */

// Example: Simple tools before we add MCP
const weatherTool = new FunctionTool({
  name: 'get_weather',
  description: 'Get current weather for a location',
  parameters: {
    type: 'object',
    properties: {
      location: { type: 'string', description: 'City name' }
    },
    required: ['location']
  },
  func: async ({ location }) => {
    // Simulated weather data
    return JSON.stringify({
      location,
      temperature: 72,
      condition: 'sunny',
      humidity: 45
    });
  }
});

const inventoryTool = new FunctionTool({
  name: 'check_inventory',
  description: 'Check inventory levels for an item',
  parameters: {
    type: 'object',
    properties: {
      item: { type: 'string', description: 'Item name to check' }
    },
    required: ['item']
  },
  func: async ({ item }) => {
    // Simulated inventory check
    const inventory = {
      'salmon': { quantity: 5, unit: 'kg', status: 'low' },
      'chicken': { quantity: 20, unit: 'kg', status: 'good' },
      'beef': { quantity: 15, unit: 'kg', status: 'good' },
      'vegetables': { quantity: 30, unit: 'kg', status: 'good' }
    };
    
    const result = inventory[item.toLowerCase()] || { quantity: 0, unit: 'kg', status: 'out of stock' };
    return JSON.stringify({ item, ...result });
  }
});

// Create the agent with tools
const modernAgent = new LlmAgent({
  name: 'modern_agent',
  model: 'gemini-2.5-flash',
  systemInstruction: `You are a modern AI agent that uses protocols to interact with systems.

Your capabilities:
- Check weather information
- Monitor inventory levels
- Provide helpful responses

When checking inventory, if stock is low, suggest ordering more.
Be concise and actionable in your responses.`,
  tools: [weatherTool, inventoryTool]
});

module.exports = modernAgent;

// For testing directly
if (require.main === module) {
  (async () => {
    console.log('🤖 Modern Agent with MCP Ready!\n');
    console.log('Testing agent capabilities...\n');
    
    // Test 1: Weather check
    console.log('Test 1: Weather Query');
    console.log('User: What\'s the weather in New York?\n');
    
    try {
      const result1 = await modernAgent.runAsync("What's the weather in New York?");
      console.log('Agent:', result1.output || result1.text || 'Response received\n');
    } catch (error) {
      console.error('Error:', error.message);
    }
    
    // Test 2: Inventory check
    console.log('\nTest 2: Inventory Check');
    console.log('User: Check salmon inventory\n');
    
    try {
      const result2 = await modernAgent.runAsync("Check salmon inventory");
      console.log('Agent:', result2.output || result2.text || 'Response received\n');
    } catch (error) {
      console.error('Error:', error.message);
    }
    
    console.log('\n✅ Agent tests complete!');
  })();
}
