# Token Insight & Analytics API

A comprehensive backend service providing cryptocurrency token insights and HyperLiquid wallet PnL analytics.

## 🚀 Features

- **Token Insight API**: AI-powered analysis combining CoinGecko market data with intelligent insights
- **HyperLiquid PnL API**: Daily profit/loss tracking for HyperLiquid wallets
- **Docker Support**: Easy deployment with Docker and docker-compose
- **Rate Limiting**: Built-in protection against API abuse
- **Comprehensive Testing**: Unit and integration tests included

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Docker (optional)
- OpenAI API key (for AI insights)

## 🛠 Setup Instructions

### 1. Clone and Install

```bash
git clone https://github.com/RiteshDhapate/Full-Stack-Engineer-new--Backend-Assignment.git
cd token-analytics-api
npm install
```

### 2. Environment Configuration

```bash
cp .env.example .env
```

Edit `.env` with your API keys:
```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=3000
NODE_ENV=development
```

### 3. Run Locally

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

### 4. Docker Deployment (Recommended)

```bash
# Build and run with docker-compose
cd docker
docker-compose up --build

# Or build manually
docker build -f docker/Dockerfile -t token-analytics-api .
docker run -p 3000:3000 --env-file .env token-analytics-api
```

## 📚 API Documentation

### Token Insight API

**Endpoint**: `POST /api/token/:id/insight`

Get AI-powered insights for any cryptocurrency token.

```bash
curl -X POST http://localhost:3000/api/token/chainlink/insight \
  -H "Content-Type: application/json" \
  -d '{"vs_currency": "usd", "history_days": 30}'
```

**Response**:
```json
{
  "source": "coingecko",
  "token": {
    "id": "chainlink",
    "symbol": "link",
    "name": "Chainlink",
    "market_data": {
      "current_price_usd": 7.23,
      "market_cap_usd": 3500000000,
      "total_volume_usd": 120000000,
      "price_change_percentage_24h": -1.2
    }
  },
  "insight": {
    "reasoning": "Market analysis based on recent performance...",
    "sentiment": "Neutral"
  },
  "model": { "provider": "openai", "model": "gpt-4o-mini" }
}
```

### HyperLiquid PnL API

**Endpoint**: `GET /api/hyperliquid/:wallet/pnl`

Track daily profit/loss for HyperLiquid wallets.

```bash
curl "http://localhost:3000/api/hyperliquid/0xabc123.../pnl?start=2025-01-01&end=2025-01-03"
```

**Response**:
```json
{
  "wallet": "0xabc123...",
  "start": "2025-01-01",
  "end": "2025-01-03",
  "daily": [
    {
      "date": "2025-01-01",
      "realized_pnl_usd": 120.5,
      "unrealized_pnl_usd": -15.3,
      "fees_usd": 2.1,
      "funding_usd": -0.5,
      "net_pnl_usd": 102.6,
      "equity_usd": 10102.6
    }
  ],
  "summary": {
    "total_realized_usd": 120.5,
    "total_unrealized_usd": -15.3,
    "total_fees_usd": 2.1,
    "total_funding_usd": -0.5,
    "net_pnl_usd": 102.6
  }
}
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run specific test file
npm test -- tokenController.test.js
```

## 📁 Project Structure

```
src/
├── controllers/     # Request handlers
├── services/        # Business logic & external APIs
├── routes/          # Express route definitions
├── middleware/      # Custom middleware
└── utils/           # Helper functions

tests/
├── unit/           # Unit tests
└── integration/    # API integration tests
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3000 |
| `NODE_ENV` | Environment | development |
| `OPENAI_API_KEY` | OpenAI API key | required |
| `AI_PROVIDER` | AI provider (openai/huggingface) | openai |
| `AI_MODEL` | AI model name | gpt-4o-mini |

### Rate Limiting

- Global: 100 requests per 15 minutes per IP
- CoinGecko: 50 requests per minute
- HyperLiquid: 100 requests per minute

## 🚨 Error Handling

The API includes comprehensive error handling:

- **400**: Bad Request (invalid parameters)
- **404**: Not Found (invalid token/wallet)
- **429**: Too Many Requests (rate limited)
- **500**: Internal Server Error
- **503**: Service Unavailable (external API down)

## 📊 Health Check

```bash
curl http://localhost:3000/health
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new functionality
4. Ensure all tests pass
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🆘 Troubleshooting

### Common Issues

1. **API Key Issues**: Ensure your OpenAI API key is valid and has credits
2. **Rate Limiting**: Wait before retrying if you hit rate limits
3. **Docker Issues**: Ensure Docker daemon is running
4. **Port Conflicts**: Change PORT in .env if 3000 is occupied

### Support

For issues and questions, please open a GitHub issue with:
- Error message
- Steps to reproduce
- Environment details