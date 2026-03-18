# 🤖 Google ADK Agent - Day 1 Learning Project

A comprehensive hands-on project for learning AI Agents using Google's Agent Development Kit (ADK). This repository contains practical examples demonstrating the difference between traditional LLMs and AI Agents.

## 🎯 What You'll Learn

- **What AI Agents are** and how they differ from regular LLMs
- **Agent architecture** (Planning, Memory, Tools, Reasoning)
- **Tool integration** and autonomous actions
- **Real-world applications** of agent-based systems
- **Practical implementation** with working code examples

## � Modern AI Agent Protocols

This project now includes guides for modern AI agent protocols based on [Google's Developer Guide](https://developers.googleblog.com/developers-guide-to-ai-agent-protocols/):

### The 6 Key Protocols

1. **MCP** (Model Context Protocol) - Connect to tools & data without custom code
2. **A2A** (Agent2Agent) - Multi-agent communication
3. **UCP** (Universal Commerce) - Standardized e-commerce
4. **AP2** (Agent Payments) - Secure payment authorization
5. **A2UI** (Agent-to-UI) - Define UI components
6. **AG-UI** (Agent-User Interaction) - Stream responses

### 📖 New Documentation

- **`MCP_SETUP_GUIDE.md`** - Detailed guide for each protocol with examples
- **`PROTOCOLS_GUIDE.md`** - Quick reference and best practices
- **`agent_with_mcp.js`** - Modern agent example with protocol support

### 🎯 Your Evolution Path

**Current:** Basic agent with custom tools ✅  
**Next:** Add MCP for database/API access 🔄  
**Future:** Multi-agent system with commerce & rich UI 🚀

See `PROTOCOLS_GUIDE.md` for your roadmap!

## �📁 Project Structure

```
my-adk-agent/
├── index.js                    # Main agent entry point
├── examples/                   # 🎓 Practical learning examples
│   ├── 1-non-agent-approach.js       # Traditional LLM limitations
│   ├── 2-agent-approach.js           # Agent with tools & planning
│   ├── 3-side-by-side-comparison.js  # Direct comparison
│   ├── 4-real-world-agent.js         # Customer support example
│   └── README.md                     # Detailed examples guide
├── package.json
├── .env                        # Your API key (gitignored)
├── .env.example               # Template
└── README.md                  # This file
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up API Key

1. Get your API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Copy `.env.example` to `.env`:
   ```bash
   copy .env.example .env
   ```
3. Edit `.env` and add your key:
   ```
   GOOGLE_GENAI_API_KEY=your_api_key_here
   ```

### 3. Run the Agent

**Option A: Terminal Mode**
```bash
node index.js "What is an AI agent?"
```

**Option B: Web UI (Recommended)**
```bash
.\node_modules\.bin\adk.cmd web
```
Then open http://localhost:8000

**Option C: Use Batch Files**
```bash
.\run-agent.bat        # Terminal mode
.\run-web-ui.bat       # Web UI mode
```

## 📚 Learning Examples

### 🎓 Start Here: Run the Examples

```bash
# 1. See LLM limitations (non-agent)
node examples/1-non-agent-approach.js

# 2. See agent capabilities
node examples/2-agent-approach.js

# 3. Side-by-side comparison
node examples/3-side-by-side-comparison.js

# 4. Real-world customer support agent
node examples/4-real-world-agent.js
```

### 📖 What Each Example Teaches

| Example | What You'll Learn | Key Concepts |
|---------|------------------|--------------|
| **1. Non-Agent** | LLM limitations | No tools, no actions, knowledge cutoff |
| **2. Agent** | Agent capabilities | Tools, planning, autonomous execution |
| **3. Comparison** | Direct differences | When to use each approach |
| **4. Real-World** | Production use case | Customer support automation |

See [`examples/README.md`](examples/README.md) for detailed documentation.

## 🔑 Key Concepts Demonstrated

### **Non-Agent (Traditional LLM)**
```javascript
// Just answers questions, cannot take actions
const llm = new Gemini({ model: 'gemini-2.0-flash-exp' });
const response = await llm.generate({ prompt: "What's the weather?" });
// Response: "I cannot check real-time weather data"
```

### **Agent (With Tools & Planning)**
```javascript
// Can use tools and take actions
const agent = new LlmAgent({
  model: 'gemini-2.0-flash-exp',
  tools: [weatherTool, searchTool, fileTool],
});
const result = await agent.runAsync("What's the weather?");
// Agent calls weatherTool and returns actual weather data!
```

## 🛠️ Available Tools in Examples

The examples demonstrate various tools:

- **Weather Tool** - Get current weather data
- **Search Tool** - Search the web for information
- **Calculator Tool** - Perform accurate calculations
- **Database Tool** - Look up information from databases
- **File Tool** - Save content to files
- **Email Tool** - Send email notifications
- **Order Management** - Check orders, process refunds
- **Inventory Tool** - Check product availability

## 💡 Agent vs Non-Agent Comparison

| Capability | Non-Agent | Agent |
|------------|-----------|-------|
| Tool Usage | ❌ | ✅ |
| Data Access | ❌ | ✅ |
| Planning | ❌ | ✅ |
| Multi-step Tasks | ❌ Describes | ✅ Executes |
| Autonomous Actions | ❌ | ✅ |
| Error Recovery | ❌ | ✅ |
| Real-time Info | ❌ | ✅ |

## 🎯 Real-World Use Cases

The examples demonstrate practical applications:

1. **Customer Support** - Order tracking, refunds, inventory checks
2. **Data Analysis** - Database queries, calculations, reporting
3. **Research Assistant** - Web search, summarization, file management
4. **Business Intelligence** - Multi-step analysis, data-driven decisions

## 🔧 Hands-On Exercises

Try these to deepen your understanding:

### **Exercise 1: Modify a Tool**
Edit the weather tool in `examples/2-agent-approach.js` to add more cities.

### **Exercise 2: Create a New Tool**
Add a time zone converter tool to the agent.

### **Exercise 3: Build Your Own Agent**
Create an agent that:
- Takes a topic
- Searches for information
- Summarizes findings
- Saves to a file

### **Exercise 4: Extend the Customer Support Agent**
Add tools for:
- Scheduling callbacks
- Escalating to human agents
- Checking warranty status

## 📊 Performance Insights

From the examples, you'll observe:

- **Accuracy**: Agents provide 100% accurate calculations and data
- **Capability**: Agents can perform tasks LLMs can only describe
- **Autonomy**: Agents break down and execute complex tasks independently
- **Reliability**: Agents handle errors and retry with different approaches

## 🐛 Troubleshooting

### **Error: Missing API Key**
```bash
# Make sure .env exists with your key
GOOGLE_GENAI_API_KEY=your_key_here
```

### **Error: Module not found**
```bash
npm install
```

### **PowerShell Execution Policy Error**
Use the batch files instead:
```bash
.\run-agent.bat
.\run-web-ui.bat
```

### **Tool Not Being Called**
- Check tool description is clear
- Verify system instruction mentions the tool
- Ensure parameters schema is correct

## 📖 Learning Path

### **Day 1: Introduction to Agents** (You are here!)
- ✅ Understand what agents are
- ✅ See agent vs non-agent differences
- ✅ Run practical examples
- ✅ Build your first agent

### **Coming Next:**
- **Day 2**: Tools & MCP (Model Context Protocol)
- **Day 3**: Context Engineering & Memory
- **Day 4**: Agent Quality & Testing
- **Day 5**: Production Deployment

## 🌟 Key Takeaways

1. **Agents ≠ LLMs**: Agents combine LLMs with planning, memory, and tools
2. **Autonomous Actions**: Agents can DO things, not just talk about them
3. **Tool Integration**: Tools give agents real-world capabilities
4. **Planning**: Agents break down complex tasks into steps
5. **Business Value**: Agents automate workflows and solve real problems

## 📚 Additional Resources

- [Google ADK Documentation](https://github.com/google/adk-docs)
- [ADK Samples Repository](https://github.com/google/adk-samples)
- [Gemini API Documentation](https://ai.google.dev/docs)
- [Day 1 Analysis](../Day_1_Analysis_and_MindMap.md)

## 🤝 Contributing

Contributions welcome! Feel free to:
- Add new examples
- Improve documentation
- Fix bugs
- Share your own agent implementations

## 📄 License

ISC

## 🎓 About This Project

This project is part of the Google ADK learning series, designed to provide hands-on experience with AI agents. All examples are fully functional and demonstrate real-world agent capabilities.

---

**Ready to start?** Run the examples and see the power of AI agents in action! 🚀

```bash
node examples/1-non-agent-approach.js
```
