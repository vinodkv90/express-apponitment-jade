const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const { isAuthenticated } = require('../middlewares/authMiddleware');

router.post('/book', isAuthenticated, appointmentController.bookSlot);
router.post('/:id/cancel', isAuthenticated, appointmentController.cancelAppointment);

module.exports = router;
