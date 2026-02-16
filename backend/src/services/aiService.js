import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

class AIService {
  constructor() {
    this.baseURL = process.env.CLAUDE_CODE_ROUTER_URL || 'http://localhost:11434';
    this.apiKey = process.env.CLAUDE_CODE_ROUTER_API_KEY || 'test-key';
  }

  /**
   * Make a request to the local AI model via Claude Code Router
   */
  async makeRequest(model, messages, temperature = 0.8, maxTokens = 1000) {
    try {
      const response = await axios.post(`${this.baseURL}/v1/chat/completions`, {
        model: model,
        messages: messages,
        temperature: temperature,
        max_tokens: maxTokens,
        stream: false
      }, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      return response.data;
    } catch (error) {
      console.error('AI Service Error:', error.response?.data || error.message);
      throw new Error(`AI request failed: ${error.message}`);
    }
  }

  /**
   * Generate text using the specified model
   */
  async generateText(model, prompt, temperature = 0.8) {
    const messages = [
      {
        role: 'user',
        content: prompt
      }
    ];

    const response = await this.makeRequest(model, messages, temperature);
    
    if (response.choices && response.choices.length > 0) {
      return response.choices[0].message.content;
    }
    
    throw new Error('No response from AI model');
  }

  /**
   * Analyze text and return structured analysis
   */
  async analyzeText(model, text, analysisType = 'sentiment') {
    const prompt = this.getAnalysisPrompt(analysisType, text);
    const result = await this.generateText(model, prompt, 0.3);
    
    try {
      return JSON.parse(result);
    } catch (error) {
      console.warn('Failed to parse AI analysis result as JSON:', result);
      return { analysis: result, raw: result };
    }
  }

  /**
   * Get appropriate prompt template for analysis
   */
  getAnalysisPrompt(type, text) {
    switch (type) {
      case 'template-suggestion':
        return `Analyze this text and suggest the most appropriate meme template from this list: Distracted Boyfriend, Drake Pointing, Woman Yelling at Cat, Success Kid, Mocking Spongebob, Surprised Pikachu, Expanding Brain, This is Fine Dog. Return ONLY a JSON object with the template name and a brief reason why it fits. Text: "${text}"`;
      
      case 'caption-generation':
        return `Generate a funny, absurdist meme caption for this text. Keep it short (1-2 sentences), weird, and relatable. Text: "${text}"`;
      
      case 'tone-analysis':
        return `Analyze the tone and mood of this text. Return a JSON object with: tone (serious, humorous, sarcastic, etc.), mood (happy, frustrated, confused, etc.), and suggested meme style. Text: "${text}"`;
      
      default:
        return `Analyze this text: "${text}"`;
    }
  }
}

export default new AIService();