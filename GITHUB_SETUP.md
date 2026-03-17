# 🚀 GitHub Setup Guide

Follow these steps to push your project to GitHub.

## 📋 Prerequisites

- Git installed on your system
- GitHub account created
- Repository initialized (✅ Already done!)

## 🔧 Step-by-Step Instructions

### 1. Create a New Repository on GitHub

1. Go to [GitHub](https://github.com)
2. Click the **"+"** icon in the top right
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `my-adk-agent` (or your preferred name)
   - **Description**: "Hands-on learning project for Google ADK - AI Agents with practical examples"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

### 2. Connect Your Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
# Add the remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/my-adk-agent.git

# Verify the remote was added
git remote -v
```

### 3. Push Your Code to GitHub

```bash
# Push to GitHub (first time)
git push -u origin main
```

If you get an error about "main" vs "master", try:
```bash
# Rename branch to main if needed
git branch -M main

# Then push
git push -u origin main
```

### 4. Verify on GitHub

1. Go to your repository URL: `https://github.com/YOUR_USERNAME/my-adk-agent`
2. You should see all your files and the README

## 🔐 Authentication

If prompted for credentials, you have two options:

### Option A: Personal Access Token (Recommended)

1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name: "ADK Agent Project"
4. Select scopes: `repo` (full control of private repositories)
5. Click "Generate token"
6. **Copy the token** (you won't see it again!)
7. When Git asks for password, paste the token

### Option B: GitHub CLI

```bash
# Install GitHub CLI
winget install GitHub.cli

# Authenticate
gh auth login

# Follow the prompts
```

## 📝 Making Updates

After making changes to your code:

```bash
# Check what changed
git status

# Add all changes
git add .

# Commit with a message
git commit -m "Add new feature or fix"

# Push to GitHub
git push
```

## 🌟 Quick Commands Reference

```bash
# Check status
git status

# Add specific file
git add filename.js

# Add all files
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push

# Pull latest changes
git pull

# View commit history
git log --oneline

# Create a new branch
git checkout -b feature-name

# Switch branches
git checkout main
```

## 📚 Repository Description (For GitHub)

Use this description when creating your repository:

```
Hands-on learning project for Google ADK (Agent Development Kit). 
Includes practical examples demonstrating AI Agents vs traditional LLMs, 
with working code for customer support, data analysis, and multi-step 
task automation. Perfect for learning agent-based AI systems.
```

## 🏷️ Suggested Topics/Tags

Add these topics to your GitHub repository:

- `ai-agents`
- `google-adk`
- `gemini`
- `llm`
- `javascript`
- `nodejs`
- `agent-development`
- `tutorial`
- `learning-project`
- `hands-on`

## 📖 Making Your Repository Stand Out

### Add a Repository Banner

Create an image showing:
- Project logo
- "AI Agents with Google ADK"
- Key features

### Enable GitHub Pages (Optional)

If you want to host documentation:
1. Go to Settings → Pages
2. Select branch: `main`
3. Select folder: `/docs` (if you create one)
4. Save

### Add Badges to README

Add these at the top of your README:

```markdown
![Node.js](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)
![License](https://img.shields.io/badge/license-ISC-blue)
![Google ADK](https://img.shields.io/badge/Google-ADK-4285F4)
```

## 🤝 Collaboration Features

### Enable Issues

1. Go to Settings → Features
2. Check "Issues"
3. Others can report bugs or suggest features

### Enable Discussions

1. Go to Settings → Features
2. Check "Discussions"
3. Create categories for Q&A, ideas, etc.

### Add Contributing Guidelines

Create `CONTRIBUTING.md`:
```markdown
# Contributing

We welcome contributions! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request
```

## 🔒 Security

### Protect Your API Key

**IMPORTANT**: Your `.env` file is already in `.gitignore` and will NOT be pushed to GitHub.

To verify:
```bash
# This should show .env in the list
cat .gitignore
```

Never commit API keys or secrets to GitHub!

## 📊 Repository Insights

After pushing, you can:
- View commit history
- See code frequency
- Track contributors
- Monitor traffic

## 🎯 Next Steps After Pushing

1. **Share your repository** with others
2. **Star** other ADK projects for inspiration
3. **Fork** interesting agent projects
4. **Contribute** to the ADK community
5. **Document** your learning journey in the README

## 🆘 Troubleshooting

### Error: "fatal: remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/my-adk-agent.git
```

### Error: "Updates were rejected"
```bash
git pull origin main --rebase
git push origin main
```

### Error: "Permission denied"
- Check your authentication method
- Use Personal Access Token instead of password
- Or use GitHub CLI: `gh auth login`

### Large Files Warning
If you get warnings about large files:
```bash
# Remove node_modules from tracking
git rm -r --cached node_modules
git commit -m "Remove node_modules"
git push
```

## 📞 Need Help?

- [GitHub Documentation](https://docs.github.com)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub Community](https://github.community)

---

**Ready to push?** Follow the steps above and share your learning project with the world! 🌍
