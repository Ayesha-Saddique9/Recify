const express = require('express');
const aiController = require('../controllers/ai.controller');
const router = express.Router();

router.post('/generate-description',aiController.descGenerator)

module.exports = router;