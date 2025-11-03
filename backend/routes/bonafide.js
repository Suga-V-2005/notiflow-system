const express = require('express');
const BonafideRequest = require('../models/BonafideRequest');
const auth = require('../middleware/auth');
const router = express.Router();

// Get bonafide requests
router.get('/', auth, async (req, res) => {
  try {
    const requests = await BonafideRequest.find().populate('student', 'name studentId');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create bonafide request
router.post('/', auth, async (req, res) => {
  try {
    const requestId = `REQ-${Date.now()}`;
    const request = new BonafideRequest({
      ...req.body,
      requestId,
      student: req.user.userId
    });
    await request.save();
    res.status(201).json(request);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;