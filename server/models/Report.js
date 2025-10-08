const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  idea: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Idea',
    required: true
  },
  innovator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  ideaName: {
    type: String,
    required: true,
    trim: true
  },
  ideaConcept: {
    type: String,
    required: true
  },
  overallScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  validationOutcome: {
    type: String,
    required: true,
    enum: ['Slay', 'Mid', 'Flop']
  },
  recommendationText: {
    type: String,
    required: true
  },
  submissionDate: {
    type: Date,
    default: Date.now
  },
  pptUrl: {
    type: String
  },
  sections: {
    executiveSummary: {
      ideaName: String,
      concept: String,
      overallScore: Number,
      validationOutcome: String,
      recommendation: String,
      reportGeneratedOn: String
    },
    pragatiAIServiceProcess: {
      title: String,
      description: String,
      sections: [{
        heading: String,
        content: String
      }]
    },
    competitiveLandscape: {
      title: String,
      description: String,
      sections: [{
        heading: String,
        content: String
      }]
    },
    projectEvaluationFramework: {
      title: String,
      description: String,
      sections: [{
        heading: String,
        content: String,
        subsections: [{
          subheading: String,
          content: String
        }]
      }]
    },
    detailedEvaluation: {
      title: String,
      description: String,
      clusters: mongoose.Schema.Types.Mixed
    },
    conclusion: {
      title: String,
      content: String
    },
    recommendations: {
      title: String,
      description: String,
      items: [String]
    },
    appendix: {
      title: String,
      items: [String]
    }
  }
}, {
  timestamps: true
});

// Indexes for better query performance
reportSchema.index({ idea: 1 });
reportSchema.index({ innovator: 1 });
reportSchema.index({ validationOutcome: 1 });
reportSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Report', reportSchema);