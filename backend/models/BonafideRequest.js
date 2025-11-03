const mongoose = require('mongoose');

const bonafideRequestSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  requestId: { type: String, required: true, unique: true },
  purpose: { type: String, required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  urgency: { type: String, enum: ['normal', 'urgent'], default: 'normal' }
}, { timestamps: true });

module.exports = mongoose.model('BonafideRequest', bonafideRequestSchema);