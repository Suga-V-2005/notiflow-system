const express = require('express');
const Circular = require('../models/Circular');
const auth = require('../middleware/auth');
const router = express.Router();

// Get all circulars
router.get('/', auth, async (req, res) => {
  try {
    const circulars = await Circular.find().populate('author', 'name');
    res.json(circulars);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create circular
router.post('/', auth, async (req, res) => {
  try {
    const circular = new Circular({
      ...req.body,
      author: req.user.userId
    });
    await circular.save();
    res.status(201).json(circular);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;