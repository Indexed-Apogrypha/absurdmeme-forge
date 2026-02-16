# 🤪 AbsurdMeme Forge - Quick Start Guide

Get up and running with AbsurdMeme Forge in minutes!

## 🚀 Quick Setup

### 1. Prerequisites
- Node.js (v18+)
- Ollama with local AI models
- Claude Code Router

### 2. Install Dependencies
```bash
cd absurdmeme-forge/backend
npm install

cd ../frontend
npm install
```

### 3. Configure Environment
```bash
cp backend/.env.example backend/.env
# Edit backend/.env with your settings
```

### 4. Start the Application
```bash
# Terminal 1: Start backend
cd absurdmeme-forge/backend
npm run dev

# Terminal 2: Start frontend
cd absurdmeme-forge/frontend
npm run dev
```

### 5. Access the App
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## 🎯 Basic Usage

1. **Enter Your Text**: Type something you want to turn into a meme
2. **Get Suggestions**: Click "Suggest Templates" to see AI recommendations
3. **Generate Caption**: Click "Generate Caption" for AI-powered humor
4. **Create Meme**: Select a template and click "Create Meme"
5. **Download**: Download your masterpiece!

## 🤖 AI Models Required

Make sure you have these models installed in Ollama:

```bash
ollama pull llama3.1:8b
ollama pull qwen2.5-coder:14b-instruct-q4_K_M
```

## 🔧 Troubleshooting

### Common Issues

**"Models not found"**
- Ensure Ollama is running
- Check model names in `.env` file
- Verify models are downloaded

**"Connection refused"**
- Check if Claude Code Router is running
- Verify port configuration
- Check firewall settings

**"Template not found"**
- Ensure template images exist in `/templates` folder
- Check file permissions

### Debug Mode
Enable debug logging by setting `DEBUG=true` in your `.env` file.

## 🎨 Customization

### Adding Templates
1. Place template images in `/templates` folder
2. Update the template list in `backend/src/services/templateSelector.js`
3. Restart the backend server

### Custom Models
Update model names in `backend/.env`:
```
TEMPLATE_SELECTOR_MODEL=your-model-name
CAPTION_GENERATOR_MODEL=your-model-name
```

### Styling
Modify CSS in:
- `frontend/src/index.css` - Global styles
- `frontend/src/App.css` - Component styles

## 📱 Mobile Support

The app is fully responsive and works great on mobile devices! The interface adapts to smaller screens automatically.

## 🚀 Production Deployment

For production use:

1. **Build Frontend**:
   ```bash
   cd frontend
   npm run build
   ```

2. **Set Environment**:
   ```
   NODE_ENV=production
   ```

3. **Serve Static Files**:
   Configure your web server to serve the `frontend/dist` folder

4. **Database** (Future):
   Set up persistent storage for generated memes

## 🆘 Getting Help

- Check the [Development Documentation](DEVELOPMENT.md)
- Review [API Endpoints](../README.md#api-endpoints)
- Look at [Error Handling](DEVELOPMENT.md#security-considerations)

## 🎉 Next Steps

- Explore advanced features in the full documentation
- Customize templates and styling
- Add your own AI models
- Contribute to the project!

---

**Happy Meme Creating!** 🤪