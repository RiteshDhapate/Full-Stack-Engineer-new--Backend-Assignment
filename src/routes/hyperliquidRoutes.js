const express = require('express');
const hyperliquidController = require('../controllers/hyperliquidController');

const router = express.Router();

router.get('/:wallet/pnl', hyperliquidController.getWalletPnL);

module.exports = router;