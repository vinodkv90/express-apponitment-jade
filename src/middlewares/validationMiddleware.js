const { validationResult } = require('express-validator');

// Middleware to handle validation errors from express-validator
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }

  // Map errors into a simpler format or store in flash messages
  const extractedErrors = [];
  errors.array().map(err => extractedErrors.push({ msg: err.msg }));

  // Assuming flash messages are set up, we pass them back
  req.flash('error_msg', extractedErrors.map(e => e.msg).join(', '));
  
  // Go back to the previous page
  const backURL = req.header('Referer') || '/';
  return res.redirect(backURL);
};

module.exports = {
  validate
};
