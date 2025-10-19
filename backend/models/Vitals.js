import mongoose from 'mongoose';

const VitalsSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: {
    type: Date,
    required: [true, 'Please provide the date for vitals'],
    default: Date.now,
  },
  bloodPressure: {
    systolic: {
      type: Number,
      min: [60, 'Systolic BP cannot be less than 60'],
      max: [300, 'Systolic BP cannot be more than 300'],
    },
    diastolic: {
      type: Number,
      min: [40, 'Diastolic BP cannot be less than 40'],
      max: [200, 'Diastolic BP cannot be more than 200'],
    },
  },
  bloodSugar: {
    fasting: {
      type: Number,
      min: [50, 'Fasting sugar cannot be less than 50'],
      max: [600, 'Fasting sugar cannot be more than 600'],
    },
    random: {
      type: Number,
      min: [50, 'Random sugar cannot be less than 50'],
      max: [600, 'Random sugar cannot be more than 600'],
    },
    hba1c: {
      type: Number,
      min: [3, 'HbA1c cannot be less than 3'],
      max: [20, 'HbA1c cannot be more than 20'],
    },
  },
  weight: {
    type: Number,
    min: [20, 'Weight cannot be less than 20 kg'],
    max: [300, 'Weight cannot be more than 300 kg'],
  },
  height: {
    type: Number,
    min: [100, 'Height cannot be less than 100 cm'],
    max: [250, 'Height cannot be more than 250 cm'],
  },
  bmi: {
    type: Number,
    min: [10, 'BMI cannot be less than 10'],
    max: [60, 'BMI cannot be more than 60'],
  },
  heartRate: {
    type: Number,
    min: [40, 'Heart rate cannot be less than 40 bpm'],
    max: [200, 'Heart rate cannot be more than 200 bpm'],
  },
  temperature: {
    type: Number,
    min: [90, 'Temperature cannot be less than 90°F'],
    max: [110, 'Temperature cannot be more than 110°F'],
  },
  oxygenSaturation: {
    type: Number,
    min: [70, 'Oxygen saturation cannot be less than 70%'],
    max: [100, 'Oxygen saturation cannot be more than 100%'],
  },
  cholesterol: {
    total: {
      type: Number,
      min: [100, 'Total cholesterol cannot be less than 100 mg/dL'],
      max: [500, 'Total cholesterol cannot be more than 500 mg/dL'],
    },
    hdl: {
      type: Number,
      min: [20, 'HDL cholesterol cannot be less than 20 mg/dL'],
      max: [100, 'HDL cholesterol cannot be more than 100 mg/dL'],
    },
    ldl: {
      type: Number,
      min: [50, 'LDL cholesterol cannot be less than 50 mg/dL'],
      max: [300, 'LDL cholesterol cannot be more than 300 mg/dL'],
    },
  },
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot be more than 500 characters'],
  },
  symptoms: [{
    type: String,
    maxlength: [100, 'Symptom cannot be more than 100 characters'],
  }],
  medications: [{
    name: String,
    dosage: String,
    frequency: String,
  }],
  mood: {
    type: String,
    enum: ['excellent', 'good', 'fair', 'poor', 'very_poor'],
  },
  sleepHours: {
    type: Number,
    min: [0, 'Sleep hours cannot be negative'],
    max: [24, 'Sleep hours cannot be more than 24'],
  },
  exerciseMinutes: {
    type: Number,
    min: [0, 'Exercise minutes cannot be negative'],
    max: [1440, 'Exercise minutes cannot be more than 1440 (24 hours)'],
  },
  waterIntake: {
    type: Number, // in liters
    min: [0, 'Water intake cannot be negative'],
    max: [20, 'Water intake cannot be more than 20 liters'],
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

// Calculate BMI before saving if weight and height are provided
VitalsSchema.pre('save', function (next) {
  if (this.weight && this.height) {
    const heightInMeters = this.height / 100;
    this.bmi = Math.round((this.weight / (heightInMeters * heightInMeters)) * 10) / 10;
  }
  this.updatedAt = new Date();
  next();
});

// Index for efficient querying
VitalsSchema.index({ userId: 1, date: -1 });
VitalsSchema.index({ userId: 1, 'bloodPressure.systolic': 1 });
VitalsSchema.index({ userId: 1, 'bloodSugar.fasting': 1 });

export default mongoose.models.Vitals || mongoose.model('Vitals', VitalsSchema);
