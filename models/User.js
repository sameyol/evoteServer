// server/models/User.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 50,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  voterCardNumber: {
    type: String,
    required: true,
    unique: true,
    length: 20,
    match: /^[a-zA-Z0-9]+$/
  },
  password: {
    type: String,
    required: true
  },
  hasVoted: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
