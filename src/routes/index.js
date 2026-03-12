const express = require('express');
const router = express.Router();
const homeController = require('../controllers/homeController');

const authRoutes = require('./authRoutes');
const doctorRoutes = require('./doctorRoutes');
const appointmentRoutes = require('./appointmentRoutes');
const accountRoutes = require('./accountRoutes');

// Home route
router.get('/', homeController.index);

// Module routes
router.use('/auth', authRoutes);
router.use('/doctors', doctorRoutes);
router.use('/appointments', appointmentRoutes);
router.use('/account', accountRoutes);

module.exports = router;
