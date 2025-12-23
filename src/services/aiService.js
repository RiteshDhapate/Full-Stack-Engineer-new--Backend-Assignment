const OpenAI = require('openai');

class AIService {
  constructor() {
    this.provider = process.env.AI_PROVIDER || 'openai';
    this.model = process.env.AI_MODEL || 'gpt-4o-mini';
    
    if (this.provider === 'openai') {
      this.openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });
    }
  }

  buildPrompt(tokenData, marketChart) {
    const { token } = tokenData;
    const marketData = token.market_data;
    
    return `Analyze the following cryptocurrency token and provide insights:

Token: ${token.name} (${token.symbol.toUpperCase()})
Current Price: $${marketData.current_price_usd}
Market Cap: $${marketData.market_cap_usd?.toLocaleString()}
24h Volume: $${marketData.total_volume_usd?.toLocaleString()}
24h Price Change: ${marketData.price_change_percentage_24h?.toFixed(2)}%

Based on this data, provide a brief analysis in the following JSON format:
{
  "reasoning": "Brief market analysis and key factors affecting the token (max 200 words)",
  "sentiment": "Bullish|Bearish|Neutral"
}

Focus on:
- Price action and volume analysis
- Market cap considerations
- Overall market sentiment
- Key technical or fundamental factors

Respond ONLY with valid JSON, no additional text.`;
  }

  async generateInsight(tokenData, marketChart = null) {
    try {
      const prompt = this.buildPrompt(tokenData, marketChart);
      
      if (this.provider === 'openai') {
        return await this.callOpenAI(prompt);
      }
      
      throw new Error(`Unsupported AI provider: ${this.provider}`);
    } catch (error) {
      console.error('AI Service Error:', error);
      // Fallback response
      return {
        reasoning: "Unable to generate AI insight at this time. Please try again later.",
        sentiment: "Neutral"
      };
    }
  }

  async callOpenAI(prompt) {
    const completion = await this.openai.chat.completions.create({
      model: this.model,
      messages: [
        {
          role: "system",
          content: "You are a cryptocurrency market analyst. Provide concise, objective analysis based on the given data. Always respond with valid JSON only."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: parseInt(process.env.AI_MAX_TOKENS) || 500,
      temperature: 0.7,
    });

    const response = completion.choices[0].message.content;
    
    try {
      return JSON.parse(response);
    } catch (parseError) {
      console.error('Failed to parse AI response:', response);
      throw new Error('Invalid AI response format');
    }
  }

  getModelInfo() {
    return {
      provider: this.provider,
      model: this.model
    };
  }
}

module.exports = new AIService();