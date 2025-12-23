const hyperliquidService = require('../services/hyperliquidService');

class HyperLiquidController {
  async getWalletPnL(req, res, next) {
    try {
      const { wallet } = req.params;
      const { start, end } = req.query;

      if (!wallet) {
        return res.status(400).json({
          error: 'Wallet address is required'
        });
      }

      if (!start || !end) {
        return res.status(400).json({
          error: 'Both start and end dates are required (YYYY-MM-DD format)'
        });
      }

      const pnlData = await hyperliquidService.getWalletPnL(wallet, start, end);

      res.json(pnlData);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new HyperLiquidController();