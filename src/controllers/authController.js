const UserService = require('../services/userService');
const passport = require('passport');

exports.getLogin = (req, res) => {
  res.render('auth/login', {
    title: 'Login',
    csrfToken: req.csrfToken()
  });
};

exports.postLogin = (req, res, next) => {
  passport.authenticate('local', {
    successRedirect: '/account/dashboard',
    failureRedirect: '/auth/login',
    failureFlash: true
  })(req, res, next);
};

exports.getRegister = (req, res) => {
  res.render('auth/register', {
    title: 'Register',
    csrfToken: req.csrfToken()
  });
};

exports.postRegister = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    await UserService.registerUser(name, email, password, phone);
    req.flash('success_msg', 'Registration successful. Please log in.');
    res.redirect('/auth/login');
  } catch (error) {
    req.flash('error_msg', error.message);
    res.redirect('/auth/register');
  }
};

exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.flash('success_msg', 'You are logged out');
    res.redirect('/auth/login');
  });
};

exports.googleLogin = passport.authenticate('google', { scope: ['profile', 'email'] });

exports.googleCallback = passport.authenticate('google', {
  successRedirect: '/account/dashboard',
  failureRedirect: '/auth/login',
  failureFlash: true
});
