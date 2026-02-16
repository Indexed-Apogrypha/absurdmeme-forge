# AbsurdMeme Forge 🤪

Local AI-powered absurdist meme generator using Ollama and Claude Code Router.

## 🎯 Project Overview

AbsurdMeme Forge is a web application that uses local AI models to generate custom, absurdist memes based on user input. The project demonstrates the capabilities of our local AI development environment while creating hilariously uncanny content.

## 🏗️ Architecture

```
absurdmeme-forge/
├── frontend/           # React app with Vite
├── backend/            # Node.js API server  
├── templates/          # Meme template images
├── generated-memes/    # User-generated memes
├── config/             # AI configuration
└── docs/              # Project documentation
```

## 🧠 AI Integration

- **Text Generation**: `qwen2.5-coder:14b-instruct-q4_K_M` for creative meme captions
- **Template Selection**: `llama3.1:8b` for analyzing input and suggesting templates
- **API Translation**: Claude Code Router for Anthropic ↔ OpenAI API compatibility
- **Local Processing**: All AI processing stays on the machine

## 🚀 Features

- **Smart Text Generation**: AI suggests funny, absurdist captions
- **Template Matching**: AI recommends appropriate meme templates
- **Real-time Preview**: See meme updates as you type
- **Download Options**: Save memes in various formats
- **Template Management**: Add new meme templates easily

## 🛠️ Tech Stack

- **Frontend**: React + Vite + TypeScript
- **Backend**: Node.js + Express
- **AI**: Local Ollama models via Claude Code Router
- **Image Processing**: Canvas API
- **Storage**: Local file system

## 📁 Development Documentation

This project serves as a comprehensive example of using our local AI development environment. See the `/docs/` directory for detailed development logs and technical insights.

## 🎨 Meme Philosophy

We specialize in absurdist, uncanny content that's weirdly relatable. Think:
- "When you realize your coffee is just hot bean water"
- "Trying to explain quantum physics to your cat"
- "The existential dread of choosing a Netflix show"

## 🔒 Privacy & Security

- **Zero Data Leakage**: No user input leaves your machine
- **No Subscription Costs**: One-time setup, no recurring fees
- **Offline Capability**: Works without internet connection
- **Full Control**: Choose models, tune prompts, switch anytime

## 📖 Development Process

This project documents our complete migration from cloud-based AI tools to a local development environment. Check the `/docs/` directory for:
- Development logs and challenges
- AI model performance insights
- Local AI integration patterns
- Performance optimization techniques

## 🤖 Local AI Environment

This project showcases our successful migration to:
- **VS Code + Docker + Ollama + Claude Code**
- **Privacy-first development**
- **Cost-effective AI integration**
- **Offline-capable applications**

## 🚀 Getting Started

1. Ensure your local AI environment is set up (see migration documentation)
2. Install dependencies: `npm install`
3. Start the backend: `npm run dev:backend`
4. Start the frontend: `npm run dev:frontend`
5. Visit `http://localhost:5173` and start creating absurd memes!

## 📸 Screenshots

*Coming soon - once we build the UI!*

## 🤔 Why Absurd Memes?

Because the best way to test creative AI is with the most ridiculous, uncanny content possible. If our local models can generate genuinely funny absurdist memes, they can handle anything!

---

**Built with ❤️ using local AI - no cloud required!**