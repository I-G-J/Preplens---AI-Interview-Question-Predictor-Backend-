const express = require('express');
const router = express.Router();
const { analyzeJD } = require('../controllers/analyzeController');

router.post('/', analyzeJD);

module.exports = router;
