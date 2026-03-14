require('dotenv').config();
const express = require('express');
const path = require('path');
const session = require('express-session');
const pgSession = require('connect-pg-simple')(session);
const flash = require('connect-flash');
const passport = require('./config/passport');
const methodOverride = require('method-override');
const csurf = require('csurf');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const pool = require('./config/db'); // Knex instance can be passed to connect-pg-simple, but pg pool is better. 

const errorHandler = require('./middlewares/errorHandler');
const routes = require('./routes');

const app = express();

// View Engine
const expressLayouts = require('express-ejs-layouts');
app.use(expressLayouts);
app.set('layout', 'layout'); // default layout file
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Security Middlewares
app.use(helmet({
  contentSecurityPolicy: false // Disabled for simplicity with Bootstrap CDNs, but recommend enabling in prod
}));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Body Parsers & Method Override
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

// Session Setup with PostgreSQL store (using session table created in migrations)
const { Pool } = require('pg');
const pgPool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASS
});

app.use(session({
  store: new pgSession({
    pool: pgPool,
    tableName: 'session'
  }),
  secret: process.env.SESSION_SECRET || 'fallback_secret_key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production'
  }
}));

// Passport Setup
app.use(passport.initialize());
app.use(passport.session());

// Flash Messages
app.use(flash());

// CSRF Protection
// We exclude API or external routes if any. Here we apply it globally after session
const csrfProtection = csurf();
app.use(csrfProtection);

// Global Variables Midleware for Views
app.use((req, res, next) => {
  res.locals.success_msg = req.flash('success_msg');
  res.locals.error_msg = req.flash('error_msg');
  res.locals.user = req.user || null;
  // Make csrfToken available in all views (most views don't implicitly capture it unless passed, but we can try providing a default helper if needed, standard is to pass explicitly)
  next();
});

// Routes
app.use('/', routes);

// Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
