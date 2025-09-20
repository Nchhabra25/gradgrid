import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Report title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Report description is required'],
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  reportType: {
    type: String,
    enum: ['user_activity', 'validation_status', 'employment_trends', 'course_analytics', 'event_attendance', 'custom'],
    required: true
  },
  generatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    required: true
  },
  filters: {
    dateRange: {
      startDate: Date,
      endDate: Date
    },
    batch: [String],
    course: [String],
    company: [String],
    location: [String],
    status: [String]
  },
  data: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  fileUrl: {
    type: String,
    default: null
  },
  status: {
    type: String,
    enum: ['generating', 'completed', 'failed'],
    default: 'generating'
  },
  isScheduled: {
    type: Boolean,
    default: false
  },
  scheduleFrequency: {
    type: String,
    enum: ['daily', 'weekly', 'monthly', 'quarterly'],
    default: null
  },
  lastGenerated: Date,
  nextScheduled: Date
}, {
  timestamps: true
});

// Index for efficient queries
reportSchema.index({ reportType: 1 });
reportSchema.index({ generatedBy: 1 });
reportSchema.index({ status: 1 });
reportSchema.index({ createdAt: -1 });

const Report = mongoose.model('Report', reportSchema);

export default Report;



