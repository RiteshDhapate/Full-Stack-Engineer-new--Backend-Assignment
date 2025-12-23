const express = require('express');
const tokenController = require('../controllers/tokenController');

const router = express.Router();

router.post('/:id/insight', tokenController.getTokenInsight);

module.exports = router;