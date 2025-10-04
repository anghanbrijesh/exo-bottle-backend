import express from 'express';
import { strictLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

router.post('/', strictLimiter, async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // In production, save to database and send email
    console.log('Contact form submission:', { name, email, message });

    res.json({
      success: true,
      message: 'Thank you for your message! We will get back to you soon.'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;