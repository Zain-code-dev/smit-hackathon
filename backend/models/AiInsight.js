import mongoose from 'mongoose';

const AiInsightSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  fileId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'File',
    required: true,
  },
  summary: {
    english: {
      type: String,
      required: true,
    },
    urdu: {
      type: String,
      required: true,
    },
  },
  keyFindings: [{
    parameter: String,
    value: String,
    normalRange: String,
    status: {
      type: String,
      enum: ['normal', 'high', 'low', 'abnormal', 'critical'],
      default: 'normal',
    },
    explanation: {
      english: String,
      urdu: String,
    },
  }],
  abnormalValues: [{
    parameter: String,
    value: String,
    normalRange: String,
    severity: {
      type: String,
      enum: ['mild', 'moderate', 'severe', 'critical'],
      default: 'mild',
    },
    explanation: {
      english: String,
      urdu: String,
    },
  }],
  doctorQuestions: [{
    english: String,
    urdu: String,
  }],
  foodRecommendations: {
    avoid: [{
      english: String,
      urdu: String,
    }],
    recommended: [{
      english: String,
      urdu: String,
    }],
  },
  homeRemedies: [{
    english: String,
    urdu: String,
  }],
  overallRiskLevel: {
    type: String,
    enum: ['low', 'moderate', 'high', 'critical'],
    default: 'low',
  },
  disclaimer: {
    english: {
      type: String,
      default: 'This AI analysis is for informational purposes only and should not replace professional medical advice. Always consult with your healthcare provider.',
    },
    urdu: {
      type: String,
      default: 'Yeh AI analysis sirf jaankari ke liye hai aur professional medical advice ki jagah nahi le sakta. Hamesha apne doctor se mashwara karein.',
    },
  },
  confidence: {
    type: Number,
    min: 0,
    max: 100,
    default: 70,
  },
  processingTime: {
    type: Number, // in milliseconds
  },
  geminiResponse: {
    type: mongoose.Schema.Types.Mixed, // Store raw Gemini response
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update the updatedAt field before saving
AiInsightSchema.pre('save', function (next) {
  this.updatedAt = new Date();
  next();
});

// Index for efficient querying
AiInsightSchema.index({ userId: 1, fileId: 1 });
AiInsightSchema.index({ userId: 1, overallRiskLevel: 1 });

export default mongoose.models.AiInsight || mongoose.model('AiInsight', AiInsightSchema);
