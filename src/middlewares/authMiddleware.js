// Middleware to protect routes that require authentication
const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated && req.isAuthenticated()) {
    return next();
  }
  req.flash('error_msg', 'Please log in to view that resource');
  res.redirect('/auth/login');
};

// Middleware to redirect logged-in users away from login/register pages
const forwardAuthenticated = (req, res, next) => {
  if (!req.isAuthenticated || !req.isAuthenticated()) {
    return next();
  }
  res.redirect('/account/dashboard');
};

module.exports = {
  isAuthenticated,
  forwardAuthenticated
};
