import express from 'express';
import cors from 'cors';
import multer from 'multer';
import sharp from 'sharp';
import { v4 as uuidv4 } from 'uuid';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createMeme } from './services/memeGenerator.js';
import { getTemplateSuggestions } from './services/templateSelector.js';
import { generateCaption } from './services/captionGenerator.js';

// Get current directory (ESM equivalent of __dirname)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend/dist')));

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Serve static files from templates directory
app.use('/templates', express.static(path.join(__dirname, '../templates')));

// Serve generated memes
app.use('/generated-memes', express.static(path.join(__dirname, '../generated-memes')));

// API Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    message: 'AbsurdMeme Forge Backend is running!',
    timestamp: new Date().toISOString()
  });
});

// Get available templates
app.get('/api/templates', (req, res) => {
  // For now, return a mock list of templates
  // In a real implementation, this would scan the templates directory
  const templates = [
    {
      id: 'template1',
      name: 'Distracted Boyfriend',
      description: 'The classic relationship meme template',
      preview: '/templates/distracted-boyfriend.jpg'
    },
    {
      id: 'template2', 
      name: 'Drake Pointing',
      description: 'Approve/Disapprove format',
      preview: '/templates/drake-pointing.jpg'
    },
    {
      id: 'template3',
      name: 'Woman Yelling at Cat',
      description: 'Perfect for expressing frustration',
      preview: '/templates/woman-yelling-at-cat.jpg'
    }
  ];
  res.json(templates);
});

// Get template suggestions based on input
app.post('/api/suggest-templates', async (req, res) => {
  try {
    const { input } = req.body;
    
    if (!input) {
      return res.status(400).json({ error: 'Input text is required' });
    }

    const suggestions = await getTemplateSuggestions(input);
    res.json(suggestions);
  } catch (error) {
    console.error('Error getting template suggestions:', error);
    res.status(500).json({ error: 'Failed to get template suggestions' });
  }
});

// Generate caption suggestions
app.post('/api/generate-caption', async (req, res) => {
  try {
    const { input, templateId } = req.body;
    
    if (!input) {
      return res.status(400).json({ error: 'Input text is required' });
    }

    const caption = await generateCaption(input, templateId);
    res.json({ caption });
  } catch (error) {
    console.error('Error generating caption:', error);
    res.status(500).json({ error: 'Failed to generate caption' });
  }
});

// Create meme
app.post('/api/create-meme', upload.single('image'), async (req, res) => {
  try {
    const { topText, bottomText, templateId } = req.body;
    
    if (!topText && !bottomText) {
      return res.status(400).json({ error: 'At least one text field is required' });
    }

    // Handle custom image upload
    let memeBuffer;
    if (req.file) {
      // Process custom image
      memeBuffer = await createMeme({
        imageBuffer: req.file.buffer,
        topText,
        bottomText,
        isCustomImage: true
      });
    } else if (templateId) {
      // Use template
      memeBuffer = await createMeme({
        templateId,
        topText,
        bottomText,
        isCustomImage: false
      });
    } else {
      return res.status(400).json({ error: 'Either templateId or image file is required' });
    }

    // Generate unique filename
    const filename = `${uuidv4()}.png`;
    const outputPath = path.join(__dirname, '../generated-memes', filename);

    // Save the meme
    await sharp(memeBuffer)
      .png()
      .toFile(outputPath);

    res.json({
      success: true,
      filename: filename,
      url: `/generated-memes/${filename}`,
      message: 'Meme created successfully!'
    });

  } catch (error) {
    console.error('Error creating meme:', error);
    res.status(500).json({ error: 'Failed to create meme' });
  }
});

// Download meme
app.get('/api/download/:filename', (req, res) => {
  const filename = req.params.filename;
  const filePath = path.join(__dirname, '../generated-memes', filename);
  
  res.download(filePath, (err) => {
    if (err) {
      res.status(404).json({ error: 'File not found' });
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 AbsurdMeme Forge Backend running on http://localhost:${PORT}`);
  console.log(`📊 API available at http://localhost:${PORT}/api`);
  console.log(`🖼️  Templates available at http://localhost:${PORT}/templates`);
  console.log(`🎯 Generated memes at http://localhost:${PORT}/generated-memes`);
});

export default app;