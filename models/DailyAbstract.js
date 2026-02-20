const mongoose = require('mongoose');

const dailyAbstractSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true
  },
  day: {
    type: String,
    required: true
  },
  semester: {
    type: String,
    required: true
  },
  section: {
    type: String,
    required: true
  },
  roomNo: {
    type: String,
    required: true
  },
  totalStudents: {
    type: Number,
    required: true
  },
  schedule: {
    type: [String],
    required: true
  },
  scheduleFaculty: {
    type: [String],
    required: true
  },
  conducted: {
    type: [String],
    required: true
  },
  conductedFaculty: {
    type: [String],
    required: true
  },
  studentCount: {
    type: [Number],
    required: true
  },
  facultySignature: {
    type: String,
    default: ''
  },
  deviations: [{
    reason: String
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('DailyAbstract', dailyAbstractSchema);