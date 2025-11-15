
const express = require('express');
const router = express.Router();
const activityController = require('../controllers/activityController');

router.post('/activities', activityController.createActivity);

router.get('/activities/:userId', activityController.getUserActivities);

module.exports = router;