const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ['admin', 'member'],
    default: 'member'
  }
});

// 👇 YE LINE ADD KARO (MOST IMPORTANT)
module.exports = mongoose.model('User', userSchema);