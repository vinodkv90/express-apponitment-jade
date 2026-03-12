const express = require('express');
const router = express.Router();
const accountController = require('../controllers/accountController');
const { isAuthenticated } = require('../middlewares/authMiddleware');
const { body } = require('express-validator');
const { validate } = require('../middlewares/validationMiddleware');

router.get('/dashboard', isAuthenticated, accountController.getDashboard);
router.post('/profile', isAuthenticated, [
  body('address').optional().isString(),
  body('gender').optional().isIn(['Male', 'Female', 'Other']),
  body('dob').optional().isDate().withMessage('Invalid date format'),
  validate
], accountController.updateProfile);

module.exports = router;
