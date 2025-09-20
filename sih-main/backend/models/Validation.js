import mongoose from 'mongoose';

const validationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  validationType: {
    type: String,
    enum: ['employment', 'offer_letter', 'education', 'skills'],
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'under_review'],
    default: 'pending'
  },
  submittedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  validatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    default: null
  },
  documents: [{
    name: String,
    url: String,
    type: String,
    uploadedAt: { type: Date, default: Date.now }
  }],
  companyDetails: {
    name: String,
    hrEmail: String,
    hrName: String,
    position: String,
    salary: Number,
    startDate: Date
  },
  validationNotes: {
    type: String,
    maxlength: [500, 'Notes cannot exceed 500 characters']
  },
  rejectionReason: {
    type: String,
    maxlength: [500, 'Rejection reason cannot exceed 500 characters']
  },
  validatedAt: Date,
  expiresAt: {
    type: Date,
    default: function() {
      return new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days from now
    }
  }
}, {
  timestamps: true
});

// Index for efficient queries
validationSchema.index({ userId: 1, validationType: 1 });
validationSchema.index({ status: 1 });
validationSchema.index({ validatedBy: 1 });

const Validation = mongoose.model('Validation', validationSchema);

export default Validation;



