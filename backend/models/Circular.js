const mongoose = require('mongoose');

const circularSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, enum: ['ACADEMIC', 'EVENT', 'NOTICE'], required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, default: 'published' }
}, { timestamps: true });

module.exports = mongoose.model('Circular', circularSchema);