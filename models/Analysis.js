const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  clerkId: { type: String, required: true },
  jdText: { type: String, required: true },
  cleanedJd: { type: String, required: true },
  skills: { type: [String], default: [] },
  technicalQuestions: {
    easy: { type: [String], default: [] },
    medium: { type: [String], default: [] },
    hard: { type: [String], default: [] },
  },
  hrQuestions: { type: [String], default: [] },
  mode: { type: String, enum: ['technical', 'nontechnical', 'hr', 'full'], default: 'full' },
  createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('Analysis', analysisSchema);
