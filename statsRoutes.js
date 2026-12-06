const express = require('express');
const asyncHandler = require('../middleware/asyncHandler');
const c = require('../controllers/statsController');

const router = express.Router();

router.get('/dashboard', asyncHandler(c.getDashboard));
router.get('/progress', asyncHandler(c.getProgress));

module.exports = router;
