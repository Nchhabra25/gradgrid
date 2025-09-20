import Admin from '../models/Admin.js';
import User from '../models/User.js';
import Validation from '../models/Validation.js';
import Report from '../models/Report.js';
import jwt from 'jsonwebtoken';

// Admin Authentication
export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Email and password are required'
      });
    }

    const admin = await Admin.findOne({ email, isActive: true });
    if (!admin) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials'
      });
    }

    const isPasswordValid = await admin.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials'
      });
    }

    const token = jwt.sign(
      { 
        adminId: admin._id, 
        role: admin.role,
        permissions: admin.permissions 
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      data: {
        admin: admin.toJSON(),
        token
      }
    });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

// Get admin profile
export const getAdminProfile = async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin.adminId);
    if (!admin) {
      return res.status(404).json({
        success: false,
        error: 'Admin not found'
      });
    }

    res.json({
      success: true,
      data: admin.toJSON()
    });
  } catch (error) {
    console.error('Get admin profile error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

// User Management
export const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, batch, course, status } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } }
      ];
    }

    if (batch) query.batch = batch;
    if (course) query.course = course;
    if (status) query.employmentStatus = status;

    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await User.countDocuments(query);

    res.json({
      success: true,
      data: {
        users,
        pagination: {
          current: parseInt(page),
          pages: Math.ceil(total / limit),
          total
        }
      }
    });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

// Validation Management
export const getValidations = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, type } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (status) query.status = status;
    if (type) query.validationType = type;

    const validations = await Validation.find(query)
      .populate('userId', 'name email batch course company')
      .populate('validatedBy', 'name email role')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Validation.countDocuments(query);

    res.json({
      success: true,
      data: {
        validations,
        pagination: {
          current: parseInt(page),
          pages: Math.ceil(total / limit),
          total
        }
      }
    });
  } catch (error) {
    console.error('Get validations error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

export const updateValidationStatus = async (req, res) => {
  try {
    const { validationId } = req.params;
    const { status, notes, rejectionReason } = req.body;

    const validation = await Validation.findById(validationId);
    if (!validation) {
      return res.status(404).json({
        success: false,
        error: 'Validation not found'
      });
    }

    validation.status = status;
    validation.validatedBy = req.admin.adminId;
    validation.validatedAt = new Date();
    
    if (notes) validation.validationNotes = notes;
    if (rejectionReason) validation.rejectionReason = rejectionReason;

    await validation.save();

    res.json({
      success: true,
      data: validation
    });
  } catch (error) {
    console.error('Update validation status error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

// Reporting
export const generateReport = async (req, res) => {
  try {
    const { reportType, filters, title, description } = req.body;

    const report = new Report({
      title,
      description,
      reportType,
      generatedBy: req.admin.adminId,
      filters,
      status: 'generating'
    });

    await report.save();

    // Generate report data based on type
    let reportData = {};
    
    switch (reportType) {
      case 'user_activity':
        reportData = await generateUserActivityReport(filters);
        break;
      case 'validation_status':
        reportData = await generateValidationReport(filters);
        break;
      case 'employment_trends':
        reportData = await generateEmploymentTrendsReport(filters);
        break;
      case 'course_analytics':
        reportData = await generateCourseAnalyticsReport(filters);
        break;
      default:
        reportData = { message: 'Report type not implemented' };
    }

    report.data = reportData;
    report.status = 'completed';
    report.lastGenerated = new Date();
    await report.save();

    res.json({
      success: true,
      data: report
    });
  } catch (error) {
    console.error('Generate report error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

export const getReports = async (req, res) => {
  try {
    const { page = 1, limit = 10, reportType } = req.query;
    const skip = (page - 1) * limit;

    let query = { generatedBy: req.admin.adminId };
    if (reportType) query.reportType = reportType;

    const reports = await Report.find(query)
      .populate('generatedBy', 'name email role')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Report.countDocuments(query);

    res.json({
      success: true,
      data: {
        reports,
        pagination: {
          current: parseInt(page),
          pages: Math.ceil(total / limit),
          total
        }
      }
    });
  } catch (error) {
    console.error('Get reports error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

// Helper functions for report generation
const generateUserActivityReport = async (filters) => {
  const query = {};
  if (filters?.dateRange?.startDate) {
    query.createdAt = { $gte: new Date(filters.dateRange.startDate) };
  }
  if (filters?.dateRange?.endDate) {
    query.createdAt = { ...query.createdAt, $lte: new Date(filters.dateRange.endDate) };
  }

  const totalUsers = await User.countDocuments(query);
  const usersByBatch = await User.aggregate([
    { $match: query },
    { $group: { _id: '$batch', count: { $sum: 1 } } },
    { $sort: { _id: 1 } }
  ]);
  const usersByCourse = await User.aggregate([
    { $match: query },
    { $group: { _id: '$course', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);

  return {
    totalUsers,
    usersByBatch,
    usersByCourse,
    generatedAt: new Date()
  };
};

const generateValidationReport = async (filters) => {
  const query = {};
  if (filters?.dateRange?.startDate) {
    query.createdAt = { $gte: new Date(filters.dateRange.startDate) };
  }
  if (filters?.dateRange?.endDate) {
    query.createdAt = { ...query.createdAt, $lte: new Date(filters.dateRange.endDate) };
  }

  const totalValidations = await Validation.countDocuments(query);
  const validationsByStatus = await Validation.aggregate([
    { $match: query },
    { $group: { _id: '$status', count: { $sum: 1 } } }
  ]);
  const validationsByType = await Validation.aggregate([
    { $match: query },
    { $group: { _id: '$validationType', count: { $sum: 1 } } }
  ]);

  return {
    totalValidations,
    validationsByStatus,
    validationsByType,
    generatedAt: new Date()
  };
};

const generateEmploymentTrendsReport = async (filters) => {
  const query = {};
  if (filters?.dateRange?.startDate) {
    query.createdAt = { $gte: new Date(filters.dateRange.startDate) };
  }
  if (filters?.dateRange?.endDate) {
    query.createdAt = { ...query.createdAt, $lte: new Date(filters.dateRange.endDate) };
  }

  const employmentByStatus = await User.aggregate([
    { $match: query },
    { $group: { _id: '$employmentStatus', count: { $sum: 1 } } }
  ]);
  const topCompanies = await User.aggregate([
    { $match: { ...query, company: { $exists: true, $ne: '' } } },
    { $group: { _id: '$company', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 10 }
  ]);

  return {
    employmentByStatus,
    topCompanies,
    generatedAt: new Date()
  };
};

const generateCourseAnalyticsReport = async (filters) => {
  const query = {};
  if (filters?.dateRange?.startDate) {
    query.createdAt = { $gte: new Date(filters.dateRange.startDate) };
  }
  if (filters?.dateRange?.endDate) {
    query.createdAt = { ...query.createdAt, $lte: new Date(filters.dateRange.endDate) };
  }

  const courseStats = await User.aggregate([
    { $match: query },
    {
      $group: {
        _id: '$course',
        totalStudents: { $sum: 1 },
        employed: {
          $sum: { $cond: [{ $eq: ['$employmentStatus', 'employed'] }, 1, 0] }
        },
        avgSalary: { $avg: '$salary' }
      }
    },
    { $sort: { totalStudents: -1 } }
  ]);

  return {
    courseStats,
    generatedAt: new Date()
  };
};



