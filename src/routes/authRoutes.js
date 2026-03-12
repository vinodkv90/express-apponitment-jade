const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { forwardAuthenticated, isAuthenticated } = require('../middlewares/authMiddleware');
const { body } = require('express-validator');
const { validate } = require('../middlewares/validationMiddleware');

router.get('/login', forwardAuthenticated, authController.getLogin);
router.post('/login', [
  body('email').isEmail().withMessage('Enter a valid email'),
  body('password').notEmpty().withMessage('Password is required'),
  validate
], authController.postLogin);

router.get('/register', forwardAuthenticated, authController.getRegister);
router.post('/register', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Enter a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  validate
], authController.postRegister);

router.get('/logout', authController.logout);

// Google OAuth
router.get('/google', authController.googleLogin);
router.get('/google/callback', authController.googleCallback);

module.exports = router;
