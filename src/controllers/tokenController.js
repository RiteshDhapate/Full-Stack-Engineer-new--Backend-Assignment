const coinGeckoService = require('../services/coinGeckoService');
const aiService = require('../services/aiService');

class TokenController {
  async getTokenInsight(req, res, next) {
    try {
      const { id } = req.params;
      const { vs_currency = 'usd', history_days = 30 } = req.body;

      if (!id || typeof id !== 'string') {
        return res.status(400).json({
          error: 'Invalid token ID provided'
        });
      }

      const tokenData = await coinGeckoService.getTokenData(id, vs_currency);
      
      let marketChart = null;
      if (history_days && history_days > 0) {
        try {
          marketChart = await coinGeckoService.getMarketChart(id, vs_currency, history_days);
        } catch (chartError) {
          console.warn('Failed to fetch market chart:', chartError.message);
        }
      }

      const insight = await aiService.generateInsight({ token: tokenData }, marketChart);

      const response = {
        source: 'coingecko',
        token: tokenData,
        insight: insight,
        model: aiService.getModelInfo()
      };

      res.json(response);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new TokenController();