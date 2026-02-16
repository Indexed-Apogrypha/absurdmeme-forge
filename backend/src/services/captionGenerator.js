import aiService from './aiService.js';

/**
 * Service for generating meme captions using AI
 */
class CaptionGeneratorService {
  constructor() {
    this.defaultModel = 'qwen2.5-coder:14b-instruct-q4_K_M';
  }

  /**
   * Generate a caption for the given input and template
   */
  async generateCaption(input, templateId = null) {
    try {
      const templateDetails = templateId ? 
        this.getTemplateDetails(templateId) : 
        { name: 'Custom', description: 'Custom meme' };

      const prompt = this.buildCaptionPrompt(input, templateDetails);
      const caption = await aiService.generateText(
        this.defaultModel, 
        prompt, 
        0.8 // High creativity for absurdist content
      );

      return this.cleanCaption(caption);
    } catch (error) {
      console.error('Error generating caption:', error);
      return this.getFallbackCaption(input, templateId);
    }
  }

  /**
   * Build the prompt for caption generation
   */
  buildCaptionPrompt(input, templateDetails) {
    return `Generate a funny, absurdist meme caption for this input: "${input}"

Template: ${templateDetails.name}
Template Description: ${templateDetails.description}

Guidelines:
1. Keep it short and punchy (1-2 sentences maximum)
2. Make it weirdly relatable and absurd
3. Use internet meme language and humor
4. Don't be too literal - add a twist
5. Make it shareable and funny

Examples of good captions:
- "When you realize your coffee is just hot bean water"
- "Trying to explain quantum physics to your cat"
- "The existential dread of choosing a Netflix show"

Return ONLY the caption text, no explanations or formatting.`;
  }

  /**
   * Clean up the AI-generated caption
   */
  cleanCaption(caption) {
    // Remove any quotes or formatting that might be in the response
    let cleaned = caption.trim();
    
    // Remove leading/trailing quotes
    cleaned = cleaned.replace(/^["']|["']$/g, '');
    
    // Remove any "Caption:" prefixes
    cleaned = cleaned.replace(/^Caption:\s*/i, '');
    
    // Limit length to reasonable meme caption size
    if (cleaned.length > 200) {
      cleaned = cleaned.substring(0, 200) + '...';
    }
    
    return cleaned;
  }

  /**
   * Get fallback caption if AI fails
   */
  getFallbackCaption(input, templateId) {
    const fallbackCaptions = [
      "When you realize reality is just a simulation",
      "Trying to adult but your brain says no",
      "This is fine. Everything is fine.",
      "When the WiFi goes out during your important meeting",
      "Me trying to remember why I walked into this room",
      "When you finally understand the assignment",
      "Plot twist: I have no idea what I'm doing",
      "Existential crisis loading...",
      "When you're 37 seconds into a 38-second hug",
      "My brain: 'Let's do something productive!' Also my brain: 'But first, let's scroll TikTok for 3 hours'"
    ];

    // Use input to seed random selection
    const seed = this.hashString(input);
    const index = Math.abs(seed) % fallbackCaptions.length;
    
    return fallbackCaptions[index];
  }

  /**
   * Simple string hash function for deterministic random selection
   */
  hashString(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return hash;
  }

  /**
   * Get template details by ID (copied from templateSelector for independence)
   */
  getTemplateDetails(templateId) {
    const templates = {
      'template1': {
        id: 'template1',
        name: 'Distracted Boyfriend',
        description: 'The classic relationship meme template'
      },
      'template2': {
        id: 'template2',
        name: 'Drake Pointing',
        description: 'Approve/Disapprove format'
      },
      'template3': {
        id: 'template3',
        name: 'Woman Yelling at Cat',
        description: 'Perfect for expressing frustration'
      }
    };

    return templates[templateId] || { name: 'Custom', description: 'Custom meme' };
  }
}

export default new CaptionGeneratorService();