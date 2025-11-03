const express = require('express');
const Circular = require('../models/Circular');
const BonafideRequest = require('../models/BonafideRequest');
const User = require('../models/User');
const auth = require('../middleware/auth');
const router = express.Router();

// Admin dashboard stats
router.get('/stats', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const totalCirculars = await Circular.countDocuments();
    const pendingRequests = await BonafideRequest.countDocuments({ status: 'pending' });
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalStaff = await User.countDocuments({ role: 'staff' });

    res.json({
      totalCirculars,
      pendingRequests,
      totalStudents,
      totalStaff
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;