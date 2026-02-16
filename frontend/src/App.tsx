import React, { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

interface Template {
  id: string
  name: string
  description: string
  preview: string
}

interface MemeResult {
  success: boolean
  filename?: string
  url?: string
  message?: string
}

function App() {
  // State
  const [inputText, setInputText] = useState('')
  const [topText, setTopText] = useState('')
  const [bottomText, setBottomText] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const [templates, setTemplates] = useState<Template[]>([])
  const [suggestedTemplates, setSuggestedTemplates] = useState<Template[]>([])
  const [generatedCaption, setGeneratedCaption] = useState('')
  const [memePreview, setMemePreview] = useState<string | null>(null)
  const [generatedMeme, setGeneratedMeme] = useState<MemeResult | null>(null)
  
  // Loading states
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Effects
  useEffect(() => {
    fetchTemplates()
  }, [])

  // API Functions
  const fetchTemplates = async () => {
    try {
      const response = await axios.get('/api/templates')
      setTemplates(response.data)
    } catch (err) {
      console.error('Error fetching templates:', err)
      setError('Failed to load templates')
    }
  }

  const suggestTemplates = async () => {
    if (!inputText.trim()) {
      setError('Please enter some text to analyze')
      return
    }

    setIsAnalyzing(true)
    setError(null)
    
    try {
      const response = await axios.post('/api/suggest-templates', { input: inputText })
      setSuggestedTemplates(response.data)
    } catch (err) {
      console.error('Error suggesting templates:', err)
      setError('Failed to suggest templates')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const generateCaption = async () => {
    if (!inputText.trim()) {
      setError('Please enter some text to generate caption')
      return
    }

    setIsGenerating(true)
    setError(null)
    
    try {
      const response = await axios.post('/api/generate-caption', { 
        input: inputText, 
        templateId: selectedTemplate 
      })
      setGeneratedCaption(response.data.caption)
    } catch (err) {
      console.error('Error generating caption:', err)
      setError('Failed to generate caption')
    } finally {
      setIsGenerating(false)
    }
  }

  const createMeme = async () => {
    if (!topText.trim() && !bottomText.trim()) {
      setError('Please provide at least one text field')
      return
    }

    if (!selectedTemplate) {
      setError('Please select a template')
      return
    }

    setIsCreating(true)
    setError(null)
    setGeneratedMeme(null)
    
    try {
      const response = await axios.post('/api/create-meme', {
        topText,
        bottomText,
        templateId: selectedTemplate
      })
      
      setGeneratedMeme(response.data)
      if (response.data.url) {
        setMemePreview(response.data.url)
      }
    } catch (err: any) {
      console.error('Error creating meme:', err)
      setError(err.response?.data?.error || 'Failed to create meme')
    } finally {
      setIsCreating(false)
    }
  }

  // Event Handlers
  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId)
    setMemePreview(null)
    setGeneratedMeme(null)
  }

  const handleUseSuggestion = (template: Template) => {
    setSelectedTemplate(template.id)
    setMemePreview(null)
    setGeneratedMeme(null)
  }

  const handleUseCaption = () => {
    if (generatedCaption) {
      setBottomText(generatedCaption)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🤪 AbsurdMeme Forge</h1>
        <p>Local AI-powered absurdist meme generator</p>
      </header>

      {error && (
        <div className="alert alert-error">
          <strong>Error:</strong> {error}
        </div>
      )}

      <div className="container">
        {/* Input Section */}
        <div className="card">
          <h2>Input & Analysis</h2>
          
          <div className="input-group">
            <label htmlFor="inputText">Your Input Text</label>
            <textarea
              id="inputText"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Enter text to analyze and turn into a meme..."
            />
          </div>

          <div className="button-group">
            <button 
              className="btn btn-primary" 
              onClick={suggestTemplates}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? <span className="loading"></span> : 'Suggest Templates'}
            </button>
            <button 
              className="btn btn-secondary" 
              onClick={generateCaption}
              disabled={isGenerating}
            >
              {isGenerating ? <span className="loading"></span> : 'Generate Caption'}
            </button>
          </div>

          {generatedCaption && (
            <div className="card" style={{ marginTop: '1rem' }}>
              <h3>Generated Caption</h3>
              <p>{generatedCaption}</p>
              <button className="btn btn-success" onClick={handleUseCaption}>
                Use This Caption
              </button>
            </div>
          )}

          {suggestedTemplates.length > 0 && (
            <div className="card" style={{ marginTop: '1rem' }}>
              <h3>Suggested Templates</h3>
              <div className="grid">
                {suggestedTemplates.map((template) => (
                  <div 
                    key={template.id} 
                    className="template-card"
                    onClick={() => handleUseSuggestion(template)}
                  >
                    <h4>{template.name}</h4>
                    <p>{template.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Meme Creation Section */}
        <div className="card">
          <h2>Meme Creation</h2>
          
          <div className="input-group">
            <label htmlFor="topText">Top Text</label>
            <input
              id="topText"
              type="text"
              value={topText}
              onChange={(e) => setTopText(e.target.value)}
              placeholder="Optional top text"
            />
          </div>

          <div className="input-group">
            <label htmlFor="bottomText">Bottom Text</label>
            <input
              id="bottomText"
              type="text"
              value={bottomText}
              onChange={(e) => setBottomText(e.target.value)}
              placeholder="Your meme caption"
            />
          </div>

          <div className="input-group">
            <label>Template Selection</label>
            <div className="grid">
              {templates.map((template) => (
                <div 
                  key={template.id} 
                  className={`template-card ${selectedTemplate === template.id ? 'selected' : ''}`}
                  onClick={() => handleTemplateSelect(template.id)}
                >
                  <h4>{template.name}</h4>
                  <p>{template.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="button-group">
            <button 
              className="btn btn-primary" 
              onClick={createMeme}
              disabled={isCreating}
            >
              {isCreating ? <span className="loading"></span> : 'Create Meme'}
            </button>
          </div>

          {/* Meme Preview */}
          <div className="meme-preview">
            {memePreview ? (
              <img src={memePreview} alt="Generated Meme" />
            ) : generatedMeme ? (
              <div>
                <h3>{generatedMeme.message}</h3>
                {generatedMeme.filename && (
                  <a 
                    href={`/api/download/${generatedMeme.filename}`}
                    className="btn btn-success"
                    download
                  >
                    Download Meme
                  </a>
                )}
              </div>
            ) : (
              <p>Upload an image or select a template to see preview</p>
            )}
          </div>
        </div>
      </div>

      {/* Status */}
      <div className="status">
        <span className={`status-badge ${isAnalyzing || isGenerating || isCreating ? 'status-loading' : 'status-idle'}`}>
          {isAnalyzing && 'Analyzing...'}
          {isGenerating && 'Generating...'}
          {isCreating && 'Creating...'}
          {!isAnalyzing && !isGenerating && !isCreating && 'Ready'}
        </span>
      </div>
    </div>
  )
}

export default App