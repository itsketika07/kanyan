// Load environment variables from .env before anything else
require('dotenv').config();

const express = require('express');
const helmet  = require('helmet');
const path    = require('path');

// Route modules
const indexRoute   = require('./routes/index');
const contactRoute = require('./routes/contact');

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── Security middleware ───────────────────────────────────────────────────
// helmet sets sensible HTTP headers (XSS protection, no-sniff, etc.)
app.use(
  helmet({
    // Allow inline styles/scripts needed for the landing page
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc:   ["'self'", "'unsafe-inline'", 'fonts.googleapis.com'],
        fontSrc:    ["'self'", 'fonts.gstatic.com'],
        imgSrc:     ["'self'", 'data:'],
        scriptSrc:  ["'self'"],
      },
    },
  })
);

// ─── View engine ──────────────────────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ─── Static assets ────────────────────────────────────────────────────────
// Serves everything under /public (CSS, JS, images) at the root URL
app.use(express.static(path.join(__dirname, 'public')));

// ─── Body parsing ─────────────────────────────────────────────────────────
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// ─── Routes ───────────────────────────────────────────────────────────────
app.use('/',        indexRoute);
app.use('/contact', contactRoute);

// ─── 404 handler ──────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page Not Found | Kanyan.in' });
});

// ─── Global error handler ─────────────────────────────────────────────────
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong. Please try again later.');
});

// ─── Start server ─────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Kanyan server running at http://localhost:${PORT}`);
});
