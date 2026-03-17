# 🚀 Practical Agent Examples - Hands-On Learning

This directory contains practical, runnable examples demonstrating the difference between traditional LLMs and AI Agents.

## 📁 Examples Overview

### 1️⃣ **Non-Agent Approach** (`1-non-agent-approach.js`)
Traditional LLM without tools or autonomous actions.

**What it demonstrates:**
- Simple question-answering
- Limitations of LLMs without tools
- Cannot access real-time data
- Cannot take actions

**Run it:**
```bash
node examples/1-non-agent-approach.js
```

**Expected output:**
- LLM tries to answer but admits it cannot access real data
- Can only provide general information
- No tool usage or actions

---

### 2️⃣ **Agent Approach** (`2-agent-approach.js`)
Full-featured agent with tools, planning, and autonomous actions.

**What it demonstrates:**
- Tool usage (weather, search, file operations)
- Multi-step planning and execution
- Error recovery and adaptation
- Autonomous task completion

**Run it:**
```bash
node examples/2-agent-approach.js
```

**Expected output:**
- Agent uses tools to get real data
- Executes multi-step tasks autonomously
- Handles errors gracefully
- Provides accurate, action-based results

---

### 3️⃣ **Side-by-Side Comparison** (`3-side-by-side-comparison.js`)
Direct comparison of non-agent vs agent approaches on the same tasks.

**What it demonstrates:**
- Same task, different approaches
- Performance comparison
- Accuracy differences
- Capability gaps

**Scenarios tested:**
1. Mathematical calculations
2. Database lookups
3. Complex multi-step business queries

**Run it:**
```bash
node examples/3-side-by-side-comparison.js
```

**Expected output:**
- Clear comparison table
- Timing metrics
- Capability analysis
- When to use each approach

---

### 4️⃣ **Real-World Agent** (`4-real-world-agent.js`)
Production-ready customer support agent example.

**What it demonstrates:**
- Practical business use case
- Multiple tool integration
- Complex workflow handling
- Real-world problem solving

**Agent capabilities:**
- ✅ Check order status
- ✅ Process refunds
- ✅ Check inventory
- ✅ Send email notifications
- ✅ Handle multi-step requests

**Run it:**
```bash
node examples/4-real-world-agent.js
```

**Expected output:**
- Customer support conversations
- Tool usage in action
- Multi-step task execution
- Business value demonstration

---

## 🎯 Learning Path

### **Beginner** (Start Here)
1. Run `1-non-agent-approach.js` to see LLM limitations
2. Run `2-agent-approach.js` to see agent capabilities
3. Compare the outputs

### **Intermediate**
1. Run `3-side-by-side-comparison.js` for direct comparison
2. Analyze the differences in each scenario
3. Understand when to use agents vs non-agents

### **Advanced**
1. Run `4-real-world-agent.js` for production example
2. Study the tool implementations
3. Modify and extend the agent with new tools

---

## 🔧 Running All Examples

Run all examples in sequence:

```bash
# Non-agent approach
node examples/1-non-agent-approach.js

# Agent approach
node examples/2-agent-approach.js

# Side-by-side comparison
node examples/3-side-by-side-comparison.js

# Real-world example
node examples/4-real-world-agent.js
```

Or create a script to run them all:

**Windows (PowerShell):**
```powershell
Get-ChildItem examples\*.js | ForEach-Object { node $_.FullName; Write-Host "`n`n" }
```

**Linux/Mac:**
```bash
for file in examples/*.js; do node "$file"; echo -e "\n\n"; done
```

---

## 📊 Key Differences Summary

| Feature | Non-Agent | Agent |
|---------|-----------|-------|
| **Tool Usage** | ❌ No | ✅ Yes |
| **Data Access** | ❌ No | ✅ Yes |
| **Planning** | ❌ No | ✅ Yes |
| **Multi-step Tasks** | ❌ Describes only | ✅ Executes |
| **Autonomous Actions** | ❌ No | ✅ Yes |
| **Error Recovery** | ❌ Limited | ✅ Yes |
| **Real-time Info** | ❌ No | ✅ Yes |

---

## 💡 Key Takeaways

### **Non-Agents (Traditional LLMs)**
- ✅ Good for: Q&A, creative writing, general knowledge
- ❌ Bad for: Tasks requiring tools, data access, actions
- 💰 Cost: Lower (single API call)
- ⚡ Speed: Faster (no tool calls)

### **Agents**
- ✅ Good for: Complex tasks, tool usage, autonomous actions
- ❌ Bad for: Simple Q&A (overkill)
- 💰 Cost: Higher (multiple API calls)
- ⚡ Speed: Slower (tool execution time)

---

## 🎓 Understanding the Code

### **Tool Definition Pattern**
```javascript
const myTool = new FunctionTool({
  name: 'tool_name',
  description: 'What the tool does',
  parameters: {
    // JSON schema for parameters
  },
  func: async (params) => {
    // Tool implementation
    return JSON.stringify(result);
  },
});
```

### **Agent Creation Pattern**
```javascript
const agent = new LlmAgent({
  model: 'gemini-2.0-flash-exp',
  systemInstruction: 'Agent behavior and guidelines',
  tools: [tool1, tool2, tool3],
});
```

### **Agent Execution Pattern**
```javascript
const result = await agent.runAsync(userQuery);
console.log(result.output);
```

---

## 🔨 Hands-On Exercises

### **Exercise 1: Modify a Tool**
Edit `2-agent-approach.js` and change the weather data returned by `weatherTool`.

### **Exercise 2: Add a New Tool**
Create a new tool in `2-agent-approach.js`:
```javascript
const timeTool = new FunctionTool({
  name: 'get_current_time',
  description: 'Get current time',
  parameters: { type: 'object', properties: {} },
  func: async () => {
    return JSON.stringify({ time: new Date().toLocaleString() });
  },
});
```

### **Exercise 3: Create Your Own Agent**
Build a new agent that:
1. Takes a city name
2. Gets weather
3. Suggests activities based on weather
4. Saves suggestions to a file

### **Exercise 4: Extend the Customer Support Agent**
Add a new tool to `4-real-world-agent.js`:
- `schedule_callback` - Schedule a customer callback
- `escalate_to_human` - Escalate complex issues

---

## 🐛 Troubleshooting

### **Error: API Key not found**
Make sure `.env` file exists with:
```
GOOGLE_GENAI_API_KEY=your_key_here
```

### **Error: Module not found**
Install dependencies:
```bash
npm install
```

### **Tool not being called**
- Check tool description is clear
- Verify parameters schema is correct
- Ensure system instruction mentions the tool

---

## 📚 Next Steps

After completing these examples:

1. **Day 2**: Learn about MCP (Model Context Protocol) for tool interoperability
2. **Day 3**: Advanced context engineering and memory management
3. **Day 4**: Agent quality, testing, and evaluation
4. **Day 5**: Production deployment and scaling

---

## 🤝 Contributing

Feel free to:
- Add new examples
- Improve existing code
- Fix bugs
- Add more tools

---

## 📖 Additional Resources

- [Google ADK Documentation](https://github.com/google/adk-docs)
- [ADK Samples Repository](https://github.com/google/adk-samples)
- [Gemini API Documentation](https://ai.google.dev/docs)

---

**Happy Learning! 🚀**
