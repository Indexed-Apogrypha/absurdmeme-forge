import aiService from './aiService.js';

/**
 * Service for selecting appropriate meme templates based on user input
 */
class TemplateSelectorService {
  constructor() {
    this.defaultModel = 'llama3.1:8b';
  }

  /**
   * Get template suggestions based on user input
   */
  async getTemplateSuggestions(input) {
    try {
      const analysis = await aiService.analyzeText(
        this.defaultModel, 
        input, 
        'template-suggestion'
      );

      // Fallback if AI doesn't return structured data
      if (!analysis || typeof analysis !== 'object') {
        return this.getFallbackSuggestions(input);
      }

      // Process AI response
      const suggestions = [];
      
      if (analysis.template) {
        suggestions.push({
          id: this.getTemplateId(analysis.template),
          name: analysis.template,
          reason: analysis.reason || 'AI suggested this template',
          confidence: 0.8
        });
      }

      // Add fallback suggestions to ensure we have options
      const fallbackSuggestions = this.getFallbackSuggestions(input);
      fallbackSuggestions.forEach(suggestion => {
        if (!suggestions.find(s => s.id === suggestion.id)) {
          suggestions.push(suggestion);
        }
      });

      return suggestions.slice(0, 3); // Return top 3 suggestions
    } catch (error) {
      console.error('Error getting template suggestions:', error);
      return this.getFallbackSuggestions(input);
    }
  }

  /**
   * Get fallback template suggestions based on keyword matching
   */
  getFallbackSuggestions(input) {
    const suggestions = [];
    const text = input.toLowerCase();

    // Keyword-based suggestions
    if (text.includes('relationship') || text.includes('love') || text.includes('dating')) {
      suggestions.push({
        id: 'template1',
        name: 'Distracted Boyfriend',
        reason: 'Classic relationship dynamics',
        confidence: 0.7
      });
    }

    if (text.includes('choice') || text.includes('prefer') || text.includes('like') || text.includes('dislike')) {
      suggestions.push({
        id: 'template2',
        name: 'Drake Pointing',
        reason: 'Perfect for likes/dislikes',
        confidence: 0.8
      });
    }

    if (text.includes('frustrated') || text.includes('angry') || text.includes('mad')) {
      suggestions.push({
        id: 'template3',
        name: 'Woman Yelling at Cat',
        reason: 'Expressing frustration',
        confidence: 0.7
      });
    }

    if (text.includes('progress') || text.includes('growth') || text.includes('level')) {
      suggestions.push({
        id: 'template4',
        name: 'Expanding Brain',
        reason: 'Showing progression',
        confidence: 0.6
      });
    }

    if (text.includes('surprise') || text.includes('shock') || text.includes('unexpected')) {
      suggestions.push({
        id: 'template5',
        name: 'Surprised Pikachu',
        reason: 'Perfect for shock reactions',
        confidence: 0.7
      });
    }

    // Default suggestions if no keywords match
    if (suggestions.length === 0) {
      suggestions.push(
        {
          id: 'template2',
          name: 'Drake Pointing',
          reason: 'Universal approval/disapproval format',
          confidence: 0.5
        },
        {
          id: 'template1',
          name: 'Distracted Boyfriend',
          reason: 'Popular for relatable situations',
          confidence: 0.5
        },
        {
          id: 'template3',
          name: 'Woman Yelling at Cat',
          reason: 'Great for expressing emotions',
          confidence: 0.5
        }
      );
    }

    return suggestions;
  }

  /**
   * Get template ID from name
   */
  getTemplateId(templateName) {
    const templateMap = {
      'Distracted Boyfriend': 'template1',
      'Drake Pointing': 'template2',
      'Woman Yelling at Cat': 'template3',
      'Expanding Brain': 'template4',
      'Surprised Pikachu': 'template5'
    };

    return templateMap[templateName] || 'template1';
  }

  /**
   * Get template details by ID
   */
  getTemplateDetails(templateId) {
    const templates = {
      'template1': {
        id: 'template1',
        name: 'Distracted Boyfriend',
        description: 'The classic relationship meme template',
        preview: '/templates/distracted-boyfriend.jpg',
        textPositions: {
          top: { x: 50, y: 10, width: 80, align: 'center' },
          bottom: { x: 50, y: 85, width: 80, align: 'center' }
        }
      },
      'template2': {
        id: 'template2',
        name: 'Drake Pointing',
        description: 'Approve/Disapprove format',
        preview: '/templates/drake-pointing.jpg',
        textPositions: {
          top: { x: 50, y: 20, width: 80, align: 'center' },
          bottom: { x: 50, y: 70, width: 80, align: 'center' }
        }
      },
      'template3': {
        id: 'template3',
        name: 'Woman Yelling at Cat',
        description: 'Perfect for expressing frustration',
        preview: '/templates/woman-yelling-at-cat.jpg',
        textPositions: {
          top: { x: 10, y: 10, width: 80, align: 'left' },
          bottom: { x: 10, y: 80, width: 80, align: 'left' }
        }
      }
    };

    return templates[templateId] || templates['template1'];
  }
}

export default new TemplateSelectorService();