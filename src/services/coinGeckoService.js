const axios = require('axios');

class CoinGeckoService {
  constructor() {
    this.baseURL = 'https://api.coingecko.com/api/v3';
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 10000,
      headers: {
        'Accept': 'application/json',
      }
    });
  }

  async getTokenData(tokenId, vsCurrency = 'usd') {
    try {
      const response = await this.client.get(`/coins/${tokenId}`, {
        params: {
          localization: false,
          tickers: false,
          market_data: true,
          community_data: false,
          developer_data: false,
          sparkline: false
        }
      });

      const data = response.data;
      return {
        id: data.id,
        symbol: data.symbol,
        name: data.name,
        market_data: {
          current_price_usd: data.market_data.current_price[vsCurrency],
          market_cap_usd: data.market_data.market_cap[vsCurrency],
          total_volume_usd: data.market_data.total_volume[vsCurrency],
          price_change_percentage_24h: data.market_data.price_change_percentage_24h
        }
      };
    } catch (error) {
      if (error.response?.status === 404) {
        throw new Error(`Token '${tokenId}' not found`);
      }
      throw new Error(`CoinGecko API error: ${error.message}`);
    }
  }

  async getMarketChart(tokenId, vsCurrency = 'usd', days = 30) {
    try {
      const response = await this.client.get(`/coins/${tokenId}/market_chart`, {
        params: {
          vs_currency: vsCurrency,
          days: days,
          interval: days > 90 ? 'daily' : 'hourly'
        }
      });

      return response.data;
    } catch (error) {
      throw new Error(`CoinGecko market chart error: ${error.message}`);
    }
  }
}

module.exports = new CoinGeckoService();