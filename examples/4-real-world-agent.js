const { LlmAgent, FunctionTool } = require('@google/adk');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

// REAL-WORLD EXAMPLE: Customer Support Agent
// This demonstrates a practical agent that can handle customer inquiries

// Tool: Check order status
const checkOrderTool = new FunctionTool({
  name: 'check_order_status',
  description: 'Check the status of a customer order',
  parameters: {
    type: 'object',
    properties: {
      order_id: {
        type: 'string',
        description: 'The order ID to check',
      },
    },
    required: ['order_id'],
  },
  func: async ({ order_id }) => {
    console.log(`   🔧 Checking order: ${order_id}`);
    
    // Simulated order database
    const orders = {
      'ORD-001': { status: 'Shipped', tracking: 'TRK123456', eta: '2026-03-20' },
      'ORD-002': { status: 'Processing', tracking: null, eta: '2026-03-22' },
      'ORD-003': { status: 'Delivered', tracking: 'TRK789012', eta: '2026-03-17' },
    };
    
    const order = orders[order_id] || { status: 'Not Found' };
    return JSON.stringify(order);
  },
});

// Tool: Process refund
const processRefundTool = new FunctionTool({
  name: 'process_refund',
  description: 'Process a refund for an order',
  parameters: {
    type: 'object',
    properties: {
      order_id: {
        type: 'string',
        description: 'The order ID to refund',
      },
      reason: {
        type: 'string',
        description: 'Reason for refund',
      },
    },
    required: ['order_id', 'reason'],
  },
  func: async ({ order_id, reason }) => {
    console.log(`   🔧 Processing refund for: ${order_id}`);
    
    // Simulated refund processing
    return JSON.stringify({
      success: true,
      order_id,
      refund_amount: 99.99,
      refund_id: 'REF-' + Date.now(),
      estimated_days: '5-7 business days',
      reason,
    });
  },
});

// Tool: Check product availability
const checkInventoryTool = new FunctionTool({
  name: 'check_inventory',
  description: 'Check if a product is in stock',
  parameters: {
    type: 'object',
    properties: {
      product_name: {
        type: 'string',
        description: 'Name of the product',
      },
    },
    required: ['product_name'],
  },
  func: async ({ product_name }) => {
    console.log(`   🔧 Checking inventory: ${product_name}`);
    
    const inventory = {
      'laptop': { in_stock: true, quantity: 15, price: 1200 },
      'phone': { in_stock: true, quantity: 30, price: 800 },
      'tablet': { in_stock: false, quantity: 0, price: 500 },
    };
    
    const key = product_name.toLowerCase();
    const item = inventory[key] || { in_stock: false, quantity: 0 };
    return JSON.stringify(item);
  },
});

// Tool: Send email notification
const sendEmailTool = new FunctionTool({
  name: 'send_email',
  description: 'Send an email to the customer',
  parameters: {
    type: 'object',
    properties: {
      recipient: {
        type: 'string',
        description: 'Customer email',
      },
      subject: {
        type: 'string',
        description: 'Email subject',
      },
      body: {
        type: 'string',
        description: 'Email body',
      },
    },
    required: ['recipient', 'subject', 'body'],
  },
  func: async ({ recipient, subject, body }) => {
    console.log(`   📧 Sending email to: ${recipient}`);
    console.log(`      Subject: ${subject}`);
    
    // Simulated email sending
    return JSON.stringify({
      success: true,
      message_id: 'MSG-' + Date.now(),
      sent_at: new Date().toISOString(),
    });
  },
});

// Create Customer Support Agent
const customerSupportAgent = new LlmAgent({
  model: 'gemini-2.0-flash-exp',
  systemInstruction: `You are a helpful customer support agent for an e-commerce company.

Your capabilities:
- Check order status and tracking information
- Process refunds when requested
- Check product availability
- Send email confirmations

Guidelines:
- Always be polite and professional
- Use tools to get accurate information
- If processing a refund, confirm the order exists first
- Provide tracking numbers when available
- Be proactive in offering solutions

When a customer asks about an order, check the status first.
If they want a refund, process it and send a confirmation email.`,
  tools: [checkOrderTool, processRefundTool, checkInventoryTool, sendEmailTool],
});

// Test scenarios
async function scenario1_orderInquiry() {
  console.log('\n' + '='.repeat(70));
  console.log('SCENARIO 1: Customer asks about order status');
  console.log('='.repeat(70));

  const query = "Hi, can you check the status of my order ORD-001?";
  console.log(`\n👤 Customer: ${query}\n`);

  try {
    const result = await customerSupportAgent.runAsync(query);
    console.log(`🤖 Agent: ${result.output}\n`);
  } catch (error) {
    console.error('Error:', error.message);
  }
}

async function scenario2_refundRequest() {
  console.log('\n' + '='.repeat(70));
  console.log('SCENARIO 2: Customer requests a refund');
  console.log('='.repeat(70));

  const query = "I'd like to return order ORD-002. The product doesn't fit my needs. Can you process a refund?";
  console.log(`\n👤 Customer: ${query}\n`);

  try {
    const result = await customerSupportAgent.runAsync(query);
    console.log(`🤖 Agent: ${result.output}\n`);
  } catch (error) {
    console.error('Error:', error.message);
  }
}

async function scenario3_productAvailability() {
  console.log('\n' + '='.repeat(70));
  console.log('SCENARIO 3: Customer asks about product availability');
  console.log('='.repeat(70));

  const query = "Do you have tablets in stock? I want to buy one.";
  console.log(`\n👤 Customer: ${query}\n`);

  try {
    const result = await customerSupportAgent.runAsync(query);
    console.log(`🤖 Agent: ${result.output}\n`);
  } catch (error) {
    console.error('Error:', error.message);
  }
}

async function scenario4_complexRequest() {
  console.log('\n' + '='.repeat(70));
  console.log('SCENARIO 4: Complex multi-step request');
  console.log('='.repeat(70));

  const query = "I ordered a laptop (ORD-001) but now I see you have tablets. Can you check if tablets are in stock, and if not, what's the status of my laptop order?";
  console.log(`\n👤 Customer: ${query}\n`);

  try {
    const result = await customerSupportAgent.runAsync(query);
    console.log(`🤖 Agent: ${result.output}\n`);
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Main demo
async function main() {
  console.log('\n╔══════════════════════════════════════════════════════════════════╗');
  console.log('║          REAL-WORLD EXAMPLE: Customer Support Agent             ║');
  console.log('║                                                                  ║');
  console.log('║  This agent can:                                                 ║');
  console.log('║  ✅ Check order status                                           ║');
  console.log('║  ✅ Process refunds                                              ║');
  console.log('║  ✅ Check inventory                                              ║');
  console.log('║  ✅ Send emails                                                  ║');
  console.log('║  ✅ Handle complex multi-step requests                           ║');
  console.log('╚══════════════════════════════════════════════════════════════════╝');

  await scenario1_orderInquiry();
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  await scenario2_refundRequest();
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  await scenario3_productAvailability();
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  await scenario4_complexRequest();

  console.log('\n' + '='.repeat(70));
  console.log('💡 KEY INSIGHTS FROM THIS EXAMPLE:');
  console.log('='.repeat(70));
  console.log(`
1. 🎯 AUTONOMOUS ACTIONS
   - Agent decides which tools to use
   - Executes multiple steps without human intervention
   - Adapts based on tool responses

2. 🧠 INTELLIGENT PLANNING
   - Breaks down complex requests into steps
   - Checks order before processing refund
   - Provides comprehensive answers

3. 🔧 TOOL INTEGRATION
   - Seamlessly uses multiple tools
   - Combines information from different sources
   - Takes real actions (refunds, emails)

4. 💬 NATURAL INTERACTION
   - Understands customer intent
   - Provides human-like responses
   - Handles edge cases gracefully

5. 🚀 BUSINESS VALUE
   - Reduces support ticket response time
   - Handles routine tasks automatically
   - Scales customer support efficiently
  `);

  console.log('\n🎓 THIS IS WHAT MAKES AGENTS POWERFUL!');
  console.log('   They don\'t just answer questions - they take actions and solve problems.\n');
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = { customerSupportAgent, scenario1_orderInquiry, scenario2_refundRequest };
