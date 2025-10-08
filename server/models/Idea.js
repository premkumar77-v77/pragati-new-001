const mongoose = require('mongoose');

const ideaSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  domain: {
    type: String,
    required: true,
    trim: true
  },
  innovator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  college: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['draft', 'submitted', 'validated', 'approved', 'rejected'],
    default: 'draft'
  },
  overallScore: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  validationOutcome: {
    type: String,
    enum: ['Slay', 'Mid', 'Flop'],
    default: null
  },
  report: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Report'
  },
  version: {
    type: String,
    default: '1.0'
  },
  tags: [{
    type: String,
    trim: true
  }],
  collaborators: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    role: {
      type: String,
      enum: ['contributor', 'reviewer', 'advisor']
    }
  }]
}, {
  timestamps: true
});

// Indexes for better query performance
ideaSchema.index({ innovator: 1 });
ideaSchema.index({ college: 1 });
ideaSchema.index({ status: 1 });
ideaSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Idea', ideaSchema);