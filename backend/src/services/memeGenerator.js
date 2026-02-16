import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

// Get current directory (ESM equivalent of __dirname)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Service for generating memes by adding text to images
 */
class MemeGeneratorService {
  constructor() {
    this.fontPath = path.join(__dirname, '../../config/fonts/impact.ttf');
    this.defaultFontSize = 48;
    this.maxTextWidth = 800;
  }

  /**
   * Create a meme with text overlay
   */
  async createMeme(options) {
    const {
      topText = '',
      bottomText = '',
      templateId = null,
      imageBuffer = null,
      isCustomImage = false
    } = options;

    try {
      let image;

      // Load base image
      if (isCustomImage && imageBuffer) {
        image = sharp(imageBuffer);
      } else if (templateId) {
        const templatePath = this.getTemplatePath(templateId);
        image = sharp(templatePath);
      } else {
        throw new Error('Either templateId or imageBuffer is required');
      }

      // Get image metadata
      const metadata = await image.metadata();
      const width = metadata.width || 800;
      const height = metadata.height || 600;

      // Create SVG overlay for text
      const svgOverlay = this.createTextOverlay({
        topText,
        bottomText,
        width,
        height
      });

      // Composite the text overlay onto the image
      const result = await image
        .composite([{
          input: Buffer.from(svgOverlay),
          blend: 'over',
          gravity: 'northwest'
        }])
        .png()
        .toBuffer();

      return result;
    } catch (error) {
      console.error('Error creating meme:', error);
      throw new Error(`Failed to create meme: ${error.message}`);
    }
  }

  /**
   * Create SVG overlay with text
   */
  createTextOverlay({ topText, bottomText, width, height }) {
    const fontSize = this.calculateFontSize(width);
    const padding = Math.floor(width * 0.05);

    // SVG template with text styling
    return `
      <svg width="${width}" height="${height}">
        <!-- Top Text -->
        ${topText ? `
          <text x="50%" y="${padding + fontSize}" 
                text-anchor="middle" 
                font-family="Impact, Arial Black, sans-serif"
                font-size="${fontSize}" 
                fill="white" 
                stroke="black" 
                stroke-width="3"
                stroke-linejoin="round">
            ${this.escapeXml(topText)}
          </text>
          <text x="50%" y="${padding + fontSize}" 
                text-anchor="middle" 
                font-family="Impact, Arial Black, sans-serif"
                font-size="${fontSize}" 
                fill="white" 
                stroke="black" 
                stroke-width="3"
                stroke-linejoin="round">
            ${this.escapeXml(topText)}
          </text>
        ` : ''}

        <!-- Bottom Text -->
        ${bottomText ? `
          <text x="50%" y="${height - padding}" 
                text-anchor="middle" 
                font-family="Impact, Arial Black, sans-serif"
                font-size="${fontSize}" 
                fill="white" 
                stroke="black" 
                stroke-width="3"
                stroke-linejoin="round">
            ${this.escapeXml(bottomText)}
          </text>
          <text x="50%" y="${height - padding}" 
                text-anchor="middle" 
                font-family="Impact, Arial Black, sans-serif"
                font-size="${fontSize}" 
                fill="white" 
                stroke="black" 
                stroke-width="3"
                stroke-linejoin="round">
            ${this.escapeXml(bottomText)}
          </text>
        ` : ''}
      </svg>
    `;
  }

  /**
   * Calculate appropriate font size based on image width
   */
  calculateFontSize(imageWidth) {
    // Base font size calculation
    let fontSize = Math.floor(imageWidth * 0.08);
    
    // Ensure minimum and maximum sizes
    fontSize = Math.max(24, Math.min(fontSize, 96));
    
    return fontSize;
  }

  /**
   * Escape XML special characters
   */
  escapeXml(text) {
    return text
      .replace(/&/g, '&')
      .replace(/</g, '<')
      .replace(/>/g, '>')
      .replace(/"/g, '"')
      .replace(/'/g, ''');
  }

  /**
   * Get template file path
   */
  getTemplatePath(templateId) {
    const templates = {
      'template1': 'distracted-boyfriend.jpg',
      'template2': 'drake-pointing.jpg',
      'template3': 'woman-yelling-at-cat.jpg'
    };

    const filename = templates[templateId];
    if (!filename) {
      throw new Error(`Unknown template: ${templateId}`);
    }

    return path.join(__dirname, '../../templates', filename);
  }

  /**
   * Add text to an existing image buffer
   */
  async addTextToImage(imageBuffer, topText, bottomText) {
    try {
      const image = sharp(imageBuffer);
      const metadata = await image.metadata();
      const width = metadata.width || 800;
      const height = metadata.height || 600;

      const svgOverlay = this.createTextOverlay({
        topText,
        bottomText,
        width,
        height
      });

      const result = await image
        .composite([{
          input: Buffer.from(svgOverlay),
          blend: 'over',
          gravity: 'northwest'
        }])
        .png()
        .toBuffer();

      return result;
    } catch (error) {
      console.error('Error adding text to image:', error);
      throw new Error(`Failed to add text to image: ${error.message}`);
    }
  }

  /**
   * Resize image to fit meme dimensions
   */
  async resizeImage(imageBuffer, targetWidth = 800, targetHeight = 600) {
    try {
      const result = await sharp(imageBuffer)
        .resize(targetWidth, targetHeight, {
          fit: 'cover',
          position: 'center'
        })
        .png()
        .toBuffer();

      return result;
    } catch (error) {
      console.error('Error resizing image:', error);
      throw new Error(`Failed to resize image: ${error.message}`);
    }
  }

  /**
   * Check if template exists
   */
  templateExists(templateId) {
    try {
      const templatePath = this.getTemplatePath(templateId);
      return fs.existsSync(templatePath);
    } catch (error) {
      return false;
    }
  }

  /**
   * Get available templates
   */
  getAvailableTemplates() {
    const templates = [
      { id: 'template1', name: 'Distracted Boyfriend' },
      { id: 'template2', name: 'Drake Pointing' },
      { id: 'template3', name: 'Woman Yelling at Cat' }
    ];

    return templates.filter(template => this.templateExists(template.id));
  }
}

export default new MemeGeneratorService();