// server/models/Candidate.js
import mongoose from 'mongoose';

const candidateSchema = new mongoose.Schema({
  name: { type: String, required: true },
  position: { type: String, required: true },  // e.g. President
  party: { type: String },
  voteCount: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Candidate', candidateSchema);
