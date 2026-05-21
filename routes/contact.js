const express                             = require('express');
const { body, validationResult }          = require('express-validator');
const router                              = express.Router();

// Validation rules for the contact form
const contactValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required.')
    .isLength({ max: 100 }).withMessage('Name must be under 100 characters.'),

  body('email')
    .trim()
    .isEmail().withMessage('Please enter a valid email address.')
    .normalizeEmail(),

  body('message')
    .trim()
    .notEmpty().withMessage('Message is required.')
    .isLength({ max: 2000 }).withMessage('Message must be under 2000 characters.'),
];

// POST /contact — validates and processes the contact form
router.post('/', contactValidation, (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    // Redirect back with a generic error message
    // In production you could log errors.array() and show them per-field
    return res.redirect('/?message=error');
  }

  const { name, email, message } = req.body;

  // Log the submission — replace this block with your email/CRM integration
  console.log('New contact form submission:');
  console.log(`  Name:    ${name}`);
  console.log(`  Email:   ${email}`);
  console.log(`  Message: ${message}`);

  // Redirect back to home with a success flag
  res.redirect('/?message=success');
});

module.exports = router;
