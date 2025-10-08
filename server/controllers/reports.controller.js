const Report = require('../models/Report');
const Idea = require('../models/Idea');
const { asyncHandler } = require('../middleware/validation.middleware');

// Get all reports
const getAllReports = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, outcome } = req.query;
  
  // Build filter
  const filter = {};
  if (outcome) filter.validationOutcome = outcome;
  
  // Add user filter for non-admins
  if (req.user.role !== 'admin') {
    filter.innovator = req.user._id;
  }

  const reports = await Report.find(filter)
    .populate('idea', 'title domain')
    .populate('innovator', 'name email')
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .sort({ createdAt: -1 });

  const total = await Report.countDocuments(filter);

  res.json({
    reports,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    total
  });
});

// Get report by ID
const getReportById = asyncHandler(async (req, res) => {
  const report = await Report.findById(req.params.id)
    .populate('idea')
    .populate('innovator', 'name email');

  if (!report) {
    return res.status(404).json({ error: 'Report not found' });
  }

  // Check permissions
  if (req.user.role !== 'admin' && 
      report.innovator._id.toString() !== req.user._id.toString()) {
    return res.status(403).json({ error: 'Access denied' });
  }

  res.json(report);
});

// Generate report
const generateReport = asyncHandler(async (req, res) => {
  const { ideaId } = req.body;

  // Find the idea
  const idea = await Idea.findById(ideaId);
  if (!idea) {
    return res.status(404).json({ error: 'Idea not found' });
  }

  // Check permissions
  if (idea.innovator.toString() !== req.user._id.toString()) {
    return res.status(403).json({ error: 'Access denied' });
  }

  // Check if report already exists
  if (idea.report) {
    return res.status(400).json({ 
      error: 'Report already exists for this idea. Use regenerate endpoint instead.' 
    });
  }

  // Here we would call the AI service to generate the report
  // For now, we'll return a mock response
  res.status(200).json({
    message: 'Report generation initiated',
    ideaId: idea._id
  });
});

// Get user reports
const getUserReports = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, outcome } = req.query;
  
  // Build filter
  const filter = { innovator: req.params.userId };
  if (outcome) filter.validationOutcome = outcome;

  const reports = await Report.find(filter)
    .populate('idea', 'title domain')
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .sort({ createdAt: -1 });

  const total = await Report.countDocuments(filter);

  res.json({
    reports,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    total
  });
});

// Delete report (admin only)
const deleteReport = asyncHandler(async (req, res) => {
  const report = await Report.findById(req.params.id);
  
  if (!report) {
    return res.status(404).json({ error: 'Report not found' });
  }

  // Remove reference from idea
  await Idea.findByIdAndUpdate(report.idea, { report: null });

  await report.remove();

  res.json({ message: 'Report deleted successfully' });
});

module.exports = {
  getAllReports,
  getReportById,
  generateReport,
  getUserReports,
  deleteReport
};