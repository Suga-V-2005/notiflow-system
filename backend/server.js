const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple test route
app.get('/', (req, res) => {
  res.json({ message: 'Notiflow Backend is running!' });
});

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/circulars', require('./routes/circulars'));
app.use('/api/bonafide', require('./routes/bonafide'));
app.use('/api/users', require('./routes/users'));
app.use('/api/admin', require('./routes/admin')); // Add admin routes

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/notiflow', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.log('❌ MongoDB connection error:', err.message));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 API Available at: http://localhost:${PORT}/api`);
});