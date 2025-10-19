import mongoose from 'mongoose';

const FileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  filename: {
    type: String,
    required: [true, 'Please provide a filename'],
  },
  originalName: {
    type: String,
    required: [true, 'Please provide the original filename'],
  },
  fileType: {
    type: String,
    enum: ['pdf', 'image', 'document'],
    required: true,
  },
  mimeType: {
    type: String,
    required: true,
  },
  fileSize: {
    type: Number,
    required: true,
  },
  cloudinaryUrl: {
    type: String,
    required: true,
  },
  cloudinaryPublicId: {
    type: String,
    required: true,
  },
  reportType: {
    type: String,
    enum: [
      'blood_test',
      'urine_test',
      'x_ray',
      'ultrasound',
      'mri',
      'ct_scan',
      'ecg',
      'prescription',
      'vaccination',
      'other'
    ],
    default: 'other',
  },
  reportDate: {
    type: Date,
    required: [true, 'Please provide the report date'],
  },
  doctorName: {
    type: String,
  },
  hospitalName: {
    type: String,
  },
  description: {
    type: String,
    maxlength: [500, 'Description cannot be more than 500 characters'],
  },
  tags: [{
    type: String,
    maxlength: [30, 'Tag cannot be more than 30 characters'],
  }],
  isProcessed: {
    type: Boolean,
    default: false,
  },
  processingError: {
    type: String,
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
FileSchema.pre('save', function (next) {
  this.updatedAt = new Date();
  next();
});

// Index for efficient querying
FileSchema.index({ userId: 1, reportDate: -1 });
FileSchema.index({ userId: 1, reportType: 1 });

export default mongoose.models.File || mongoose.model('File', FileSchema);
