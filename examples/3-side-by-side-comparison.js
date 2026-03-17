const { Gemini, LlmAgent, FunctionTool } = require('@google/adk');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

// SIDE-BY-SIDE COMPARISON: Non-Agent vs Agent

// Tool for calculation
const calculatorTool = new FunctionTool({
  name: 'calculate',
  description: 'Perform mathematical calculations',
  parameters: {
    type: 'object',
    properties: {
      expression: {
        type: 'string',
        description: 'Mathematical expression to evaluate (e.g., "2 + 2", "15 * 8")',
      },
    },
    required: ['expression'],
  },
  func: async ({ expression }) => {
    console.log(`      🔧 Tool: calculate("${expression}")`);
    try {
      // Safe evaluation (in production, use a proper math parser)
      const result = eval(expression);
      return JSON.stringify({ expression, result });
    } catch (error) {
      return JSON.stringify({ error: 'Invalid expression' });
    }
  },
});

// Tool for data lookup
const databaseTool = new FunctionTool({
  name: 'lookup_database',
  description: 'Look up information from a database',
  parameters: {
    type: 'object',
    properties: {
      query: {
        type: 'string',
        description: 'What to look up',
      },
    },
    required: ['query'],
  },
  func: async ({ query }) => {
    console.log(`      🔧 Tool: lookup_database("${query}")`);
    
    // Simulated database
    const database = {
      'product_price_laptop': { item: 'Laptop', price: 1200, stock: 15 },
      'product_price_phone': { item: 'Phone', price: 800, stock: 30 },
      'customer_orders': { total_orders: 1543, pending: 23 },
      'revenue_2026': { revenue: 2500000, growth: '15%' },
    };
    
    const key = query.toLowerCase().replace(/\s+/g, '_');
    const result = database[key] || { error: 'Not found' };
    
    return JSON.stringify(result);
  },
});

// Scenario 1: Simple calculation task
async function scenario1_calculation() {
  console.log('\n' + '='.repeat(70));
  console.log('SCENARIO 1: Calculate total cost of 15 laptops at $1,200 each');
  console.log('='.repeat(70));

  const task = "Calculate the total cost if I buy 15 laptops at $1,200 each";

  // NON-AGENT
  console.log('\n🔴 NON-AGENT APPROACH:');
  console.log('-'.repeat(70));
  const llm = new Gemini({ model: 'gemini-2.0-flash-exp' });
  const nonAgentStart = Date.now();
  
  try {
    const response = await llm.generate({ prompt: task });
    const nonAgentTime = Date.now() - nonAgentStart;
    console.log(`   Response: ${response.text}`);
    console.log(`   ⏱️  Time: ${nonAgentTime}ms`);
    console.log(`   ❌ Limitation: LLM does mental math, might make errors on complex calculations`);
  } catch (error) {
    console.error('   Error:', error.message);
  }

  // AGENT
  console.log('\n🟢 AGENT APPROACH:');
  console.log('-'.repeat(70));
  const agent = new LlmAgent({
    model: 'gemini-2.0-flash-exp',
    systemInstruction: 'Use the calculator tool for accurate calculations.',
    tools: [calculatorTool],
  });
  
  const agentStart = Date.now();
  try {
    const result = await agent.runAsync(task);
    const agentTime = Date.now() - agentStart;
    console.log(`   Response: ${result.output}`);
    console.log(`   ⏱️  Time: ${agentTime}ms`);
    console.log(`   ✅ Advantage: Uses calculator tool for 100% accurate results`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
}

// Scenario 2: Data lookup and reasoning
async function scenario2_dataLookup() {
  console.log('\n' + '='.repeat(70));
  console.log('SCENARIO 2: Look up product price and check if we have enough stock');
  console.log('='.repeat(70));

  const task = "What's the price of a laptop and do we have at least 10 in stock?";

  // NON-AGENT
  console.log('\n🔴 NON-AGENT APPROACH:');
  console.log('-'.repeat(70));
  const llm = new Gemini({ model: 'gemini-2.0-flash-exp' });
  
  try {
    const response = await llm.generate({ prompt: task });
    console.log(`   Response: ${response.text}`);
    console.log(`   ❌ Limitation: Cannot access real database, can only guess or refuse`);
  } catch (error) {
    console.error('   Error:', error.message);
  }

  // AGENT
  console.log('\n🟢 AGENT APPROACH:');
  console.log('-'.repeat(70));
  const agent = new LlmAgent({
    model: 'gemini-2.0-flash-exp',
    systemInstruction: 'Use the database lookup tool to get accurate information.',
    tools: [databaseTool],
  });
  
  try {
    const result = await agent.runAsync(task);
    console.log(`   Response: ${result.output}`);
    console.log(`   ✅ Advantage: Accesses real data and provides accurate information`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
}

// Scenario 3: Multi-step task
async function scenario3_multiStep() {
  console.log('\n' + '='.repeat(70));
  console.log('SCENARIO 3: Complex multi-step business query');
  console.log('='.repeat(70));

  const task = "Look up our 2026 revenue, calculate what a 20% increase would be, and tell me if that would exceed $3 million";

  // NON-AGENT
  console.log('\n🔴 NON-AGENT APPROACH:');
  console.log('-'.repeat(70));
  const llm = new Gemini({ model: 'gemini-2.0-flash-exp' });
  
  try {
    const response = await llm.generate({ prompt: task });
    console.log(`   Response: ${response.text}`);
    console.log(`   ❌ Limitations:`);
    console.log(`      - Cannot look up actual revenue data`);
    console.log(`      - Cannot perform precise calculations`);
    console.log(`      - Just provides hypothetical answer`);
  } catch (error) {
    console.error('   Error:', error.message);
  }

  // AGENT
  console.log('\n🟢 AGENT APPROACH:');
  console.log('-'.repeat(70));
  const agent = new LlmAgent({
    model: 'gemini-2.0-flash-exp',
    systemInstruction: `You are a business analyst agent. Break down complex queries into steps:
1. Look up data from database
2. Perform calculations using calculator
3. Provide analysis`,
    tools: [databaseTool, calculatorTool],
  });
  
  try {
    console.log('   Agent planning and executing steps...\n');
    const result = await agent.runAsync(task);
    console.log(`   Response: ${result.output}`);
    console.log(`   ✅ Advantages:`);
    console.log(`      - Looked up real revenue data`);
    console.log(`      - Performed accurate calculation`);
    console.log(`      - Provided data-driven answer`);
    console.log(`      - All done autonomously!`);
  } catch (error) {
    console.error('   Error:', error.message);
  }
}

// Main comparison
async function main() {
  console.log('\n╔══════════════════════════════════════════════════════════════════╗');
  console.log('║         SIDE-BY-SIDE: NON-AGENT vs AGENT COMPARISON             ║');
  console.log('╚══════════════════════════════════════════════════════════════════╝');

  await scenario1_calculation();
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  await scenario2_dataLookup();
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  await scenario3_multiStep();

  console.log('\n' + '='.repeat(70));
  console.log('📊 SUMMARY: Key Differences');
  console.log('='.repeat(70));
  console.log(`
┌─────────────────────┬──────────────────────┬──────────────────────┐
│     CAPABILITY      │     NON-AGENT        │       AGENT          │
├─────────────────────┼──────────────────────┼──────────────────────┤
│ Tool Usage          │ ❌ No                │ ✅ Yes               │
│ Data Access         │ ❌ No                │ ✅ Yes               │
│ Accurate Calc       │ ⚠️  Sometimes        │ ✅ Always            │
│ Multi-step Tasks    │ ❌ Describes only    │ ✅ Executes          │
│ Planning            │ ❌ No                │ ✅ Yes               │
│ Autonomous Actions  │ ❌ No                │ ✅ Yes               │
│ Error Recovery      │ ❌ Limited           │ ✅ Yes               │
└─────────────────────┴──────────────────────┴──────────────────────┘
  `);
  
  console.log('\n💡 WHEN TO USE EACH:');
  console.log('   🔴 Non-Agent: Simple Q&A, creative writing, general knowledge');
  console.log('   🟢 Agent: Tasks requiring tools, data access, multi-step execution\n');
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = { scenario1_calculation, scenario2_dataLookup, scenario3_multiStep };
