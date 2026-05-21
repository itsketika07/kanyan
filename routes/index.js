const express = require('express');
const router  = express.Router();

// GET / — renders the main landing page
router.get('/', (req, res) => {
  res.render('index', {
    title: 'Kanyan.in — Curating Calmness',
    // Pass a success/error flash if redirected from contact form
    message: req.query.message || null,
  });
});

module.exports = router;
