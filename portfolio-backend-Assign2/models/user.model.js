// models/user.model.js
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true }, // for the assignment raw is fine; normally hash
  created:  { type: Date, default: Date.now },
  updated:  { type: Date, default: Date.now }
});

// Update `updated` on save
UserSchema.pre('save', function(next) {
  this.updated = Date.now();
  next();
});

module.exports = mongoose.model('User', UserSchema);
