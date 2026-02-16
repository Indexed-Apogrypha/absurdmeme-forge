# AbsurdMeme Forge - Development Documentation

This document tracks the development process of AbsurdMeme Forge, showcasing our migration from cloud-based AI tools to a local development environment.

## 🚀 Project Overview

AbsurdMeme Forge is a web application that uses local AI models to generate custom, absurdist memes based on user input. This project serves as a comprehensive example of using our local AI development environment.

## 🏗️ Architecture

### Frontend (React + Vite)
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development
- **Styling**: CSS-in-JS with custom design system
- **State Management**: React hooks (useState, useEffect)
- **API Client**: Axios for HTTP requests

### Backend (Node.js + Express)
- **Runtime**: Node.js with ES modules
- **Framework**: Express.js for API endpoints
- **Image Processing**: Sharp for image manipulation
- **File Upload**: Multer for handling uploads
- **AI Integration**: Custom services for AI model communication

### AI Integration
- **Template Selection**: `llama3.1:8b` for analyzing input and suggesting templates
- **Caption Generation**: `qwen2.5-coder:14b-instruct-q4_K_M` for creative meme captions
- **API Translation**: Claude Code Router for Anthropic ↔ OpenAI API compatibility
- **Local Processing**: All AI processing stays on the machine

## 📁 Project Structure

```
absurdmeme-forge/
├── frontend/           # React application
│   ├── src/
│   │   ├── App.tsx     # Main application component
│   │   ├── main.tsx    # Application entry point
│   │   ├── index.css   # Global styles
│   │   └── App.css     # Component styles
│   ├── index.html      # HTML template
│   ├── vite.config.js  # Vite configuration
│   └── package.json    # Frontend dependencies
├── backend/            # Node.js API server
│   ├── src/
│   │   ├── index.js    # Server entry point
│   │   └── services/   # AI and business logic
│   │       ├── aiService.js
│   │       ├── templateSelector.js
│   │       ├── captionGenerator.js
│   │       └── memeGenerator.js
│   ├── package.json    # Backend dependencies
│   └── .env.example    # Environment variables
├── templates/          # Meme template images
├── generated-memes/    # User-generated memes
├── config/             # Configuration files
├── docs/              # Project documentation
└── README.md          # Project overview
```

## 🧠 AI Services Architecture

### 1. AI Service (`aiService.js`)
**Purpose**: Core communication layer with local AI models
**Key Features**:
- HTTP client for Claude Code Router
- Request/response handling
- Error management
- JSON parsing with fallbacks

**Models Used**:
- `llama3.1:8b` - Template selection and analysis
- `qwen2.5-coder:14b-instruct-q4_K_M` - Creative caption generation

### 2. Template Selector Service (`templateSelector.js`)
**Purpose**: Analyze user input and suggest appropriate meme templates
**Workflow**:
1. Send input to AI model with template analysis prompt
2. Parse AI response for template recommendations
3. Fallback to keyword-based suggestions if AI fails
4. Return structured template suggestions with confidence scores

**Template Database**:
- Distracted Boyfriend
- Drake Pointing
- Woman Yelling at Cat
- Expanding Brain
- Surprised Pikachu

### 3. Caption Generator Service (`captionGenerator.js`)
**Purpose**: Generate funny, absurdist captions for memes
**Workflow**:
1. Build creative prompt with user input and template context
2. Send to high-creativity model with appropriate temperature
3. Clean and format AI response
4. Fallback to pre-written captions if AI fails

**Guidelines**:
- Keep captions short (1-2 sentences)
- Make them weirdly relatable
- Use internet meme language
- Add unexpected twists

### 4. Meme Generator Service (`memeGenerator.js`)
**Purpose**: Create actual meme images with text overlay
**Workflow**:
1. Load base image (template or custom upload)
2. Calculate appropriate font size based on image dimensions
3. Create SVG overlay with styled text
4. Composite text onto image using Sharp
5. Return processed image buffer

**Features**:
- Dynamic font sizing
- Text positioning (top/bottom)
- XML escaping for text safety
- Support for custom images and templates

## 🌐 API Endpoints

### Health Check
- `GET /api/health` - Server status check

### Templates
- `GET /api/templates` - Get available templates
- `POST /api/suggest-templates` - Get AI suggestions based on input

### Caption Generation
- `POST /api/generate-caption` - Generate creative captions

### Meme Creation
- `POST /api/create-meme` - Create meme with text overlay
- `GET /api/download/:filename` - Download generated memes

### Static Files
- `/templates/` - Template images
- `/generated-memes/` - User-generated memes

## 🔧 Development Setup

### Prerequisites
1. **Node.js** (v18+ recommended)
2. **Ollama** with local AI models
3. **Claude Code Router** for API compatibility
4. **Docker** (optional, for containerized development)

### Installation

1. **Clone and navigate to project**:
   ```bash
   cd absurdmeme-forge
   ```

2. **Install backend dependencies**:
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**:
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up environment variables**:
   ```bash
   cp backend/.env.example backend/.env
   # Edit backend/.env with your configuration
   ```

### Local AI Setup

1. **Install Ollama**:
   ```bash
   # Follow installation instructions for your platform
   # https://ollama.ai
   ```

2. **Pull required models**:
   ```bash
   ollama pull llama3.1:8b
   ollama pull qwen2.5-coder:14b-instruct-q4_K_M
   ```

3. **Start Claude Code Router**:
   ```bash
   # Follow Claude Code Router setup instructions
   # Configure to point to your Ollama instance
   ```

### Running the Application

1. **Start backend**:
   ```bash
   cd backend
   npm run dev
   ```

2. **Start frontend**:
   ```bash
   cd ../frontend
   npm run dev
   ```

3. **Access the application**:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001

## 🎨 Frontend Architecture

### Component Structure
- **App.tsx**: Main application with state management
- **Input Section**: Text input and AI analysis controls
- **Template Selection**: Grid of available templates
- **Meme Creation**: Form for creating memes
- **Preview Area**: Real-time meme preview

### State Management
- **Input Text**: User's initial text input
- **Generated Caption**: AI-generated caption
- **Selected Template**: Currently chosen template
- **Meme Preview**: URL of generated meme
- **Loading States**: Analysis, generation, creation

### Styling Approach
- **CSS Variables**: Custom properties for theming
- **Grid Layout**: Responsive two-column layout
- **Dark Theme**: Consistent dark color scheme
- **Accessibility**: Proper contrast and semantic HTML

## 🖼️ Image Processing

### Sharp Integration
- **Template Loading**: Load and process template images
- **Text Overlay**: Create SVG text overlays
- **Image Composition**: Composite text onto images
- **Format Conversion**: Convert to PNG format

### Text Rendering
- **Font Selection**: Impact font for meme style
- **Dynamic Sizing**: Calculate font size based on image
- **Positioning**: Top and bottom text placement
- **Styling**: White text with black outline

### File Management
- **Upload Handling**: Process user-uploaded images
- **Storage**: Save generated memes to filesystem
- **Cleanup**: Manage temporary files and storage

## 🤖 AI Integration Patterns

### Prompt Engineering
- **Template Analysis**: Structured prompts for template suggestions
- **Caption Generation**: Creative prompts with examples
- **Temperature Control**: High creativity for captions, low for analysis
- **Response Parsing**: JSON parsing with fallback handling

### Error Handling
- **Model Unavailable**: Graceful fallbacks when AI fails
- **Network Issues**: Retry logic and user feedback
- **Invalid Input**: Input validation and sanitization
- **Rate Limiting**: Handle API rate limits appropriately

### Performance Optimization
- **Caching**: Cache AI responses when appropriate
- **Concurrent Requests**: Handle multiple AI requests efficiently
- **Streaming**: Consider streaming responses for large outputs
- **Resource Management**: Clean up resources after processing

## 🔒 Security Considerations

### Input Validation
- **Text Sanitization**: Clean user input before processing
- **File Upload**: Validate image files and size limits
- **XSS Prevention**: Escape text in SVG overlays
- **Injection Protection**: Sanitize all user inputs

### Privacy
- **Local Processing**: No data leaves the machine
- **No Logging**: Avoid logging sensitive user input
- **Secure Storage**: Protect configuration files
- **API Keys**: Secure API key management

## 🚀 Deployment

### Development Environment
- **Local Development**: Run both frontend and backend locally
- **Hot Reload**: Fast development with Vite and Nodemon
- **Debug Mode**: Enable debug logging for troubleshooting

### Production Considerations
- **Build Process**: Build frontend for production
- **Environment Variables**: Secure production configuration
- **File Storage**: Consider cloud storage for generated memes
- **Scaling**: Handle multiple concurrent users

### Docker Support (Future)
- **Containerization**: Docker files for easy deployment
- **Multi-stage Builds**: Optimize container size
- **Environment Configuration**: Docker Compose for local development

## 📊 Monitoring and Debugging

### Logging
- **Request Logging**: Log API requests and responses
- **Error Tracking**: Capture and log errors with context
- **Performance Metrics**: Monitor response times and resource usage
- **AI Usage**: Track AI model usage and costs

### Debugging Tools
- **Development Console**: Browser console for frontend issues
- **Server Logs**: Backend logging for API issues
- **Network Inspection**: Monitor API calls and responses
- **AI Response Analysis**: Inspect AI model outputs

## 🔄 Development Workflow

### Code Style
- **ESLint**: JavaScript/TypeScript linting
- **Prettier**: Code formatting
- **TypeScript**: Type safety for frontend
- **JSDoc**: Documentation for backend functions

### Testing Strategy
- **Unit Tests**: Test individual functions and services
- **Integration Tests**: Test API endpoints
- **E2E Tests**: Test complete user workflows
- **AI Response Testing**: Validate AI model outputs

### Version Control
- **Git Workflow**: Feature branches and pull requests
- **Commit Messages**: Clear, descriptive commit messages
- **Code Review**: Peer review for all changes
- **Documentation**: Keep documentation up to date

## 🎯 Future Enhancements

### AI Improvements
- **More Models**: Support for additional AI models
- **Fine-tuning**: Custom model fine-tuning for better results
- **Multi-modal**: Support for image-based AI analysis
- **Context Awareness**: Better context understanding

### Feature Enhancements
- **Template Upload**: Allow users to upload custom templates
- **Advanced Editing**: More text styling options
- **Social Sharing**: Direct sharing to social media
- **Meme History**: Save and organize generated memes

### Performance Optimizations
- **Caching Strategy**: Implement intelligent caching
- **Lazy Loading**: Load resources on demand
- **Image Optimization**: Optimize generated meme images
- **CDN Support**: Content delivery network for static assets

## 📚 Additional Resources

- [Ollama Documentation](https://ollama.ai)
- [Claude Code Router Documentation](https://github.com/anthropics/claude-code-router)
- [Sharp Image Processing](https://sharp.pixelplumbing.com)
- [Vite Build Tool](https://vitejs.dev)
- [React Documentation](https://react.dev)

---

**Development Status**: 🚧 Active Development
**Last Updated**: February 2026
**Version**: 1.0.0