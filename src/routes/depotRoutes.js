const express = require('express');
const router = express.Router();
const depotController = require('../controllers/depotController');

router.get('/depots', depotController.getDepots);

module.exports = router;