const Idea = require('../models/Idea');
const Report = require('../models/Report');
const { asyncHandler } = require('../middleware/validation.middleware');
const { validateIdeaService } = require('../services/ai.service');

// Get all ideas
const getAllIdeas = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, status, domain } = req.query;
  
  // Build filter
  const filter = {};
  if (status) filter.status = status;
  if (domain) filter.domain = domain;
  
  // Add user filter for non-admins
  if (req.user.role !== 'admin' && req.user.role !== 'principal') {
    filter.innovator = req.user._id;
  }

  const ideas = await Idea.find(filter)
    .populate('innovator', 'name email')
    .populate('report', 'overallScore validationOutcome')
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .sort({ createdAt: -1 });

  const total = await Idea.countDocuments(filter);

  res.json({
    ideas,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    total
  });
});

// Get idea by ID
const getIdeaById = asyncHandler(async (req, res) => {
  const idea = await Idea.findById(req.params.id)
    .populate('innovator', 'name email')
    .populate('report');

  if (!idea) {
    return res.status(404).json({ error: 'Idea not found' });
  }

  // Check permissions
  if (req.user.role !== 'admin' && req.user.role !== 'principal' && 
      idea.innovator._id.toString() !== req.user._id.toString()) {
    return res.status(403).json({ error: 'Access denied' });
  }

  res.json(idea);
});

// Create a new idea
const createIdea = asyncHandler(async (req, res) => {
  const { title, description, domain } = req.body;

  const idea = await Idea.create({
    title,
    description,
    domain,
    innovator: req.user._id,
    college: req.user.college
  });

  res.status(201).json({
    message: 'Idea created successfully',
    idea
  });
});

// Update idea
const updateIdea = asyncHandler(async (req, res) => {
  const { title, description, domain, status } = req.body;

  const idea = await Idea.findById(req.params.id);
  if (!idea) {
    return res.status(404).json({ error: 'Idea not found' });
  }

  // Check permissions
  if (idea.innovator.toString() !== req.user._id.toString()) {
    return res.status(403).json({ error: 'Access denied' });
  }

  // Update fields
  idea.title = title || idea.title;
  idea.description = description || idea.description;
  idea.domain = domain || idea.domain;
  if (status) idea.status = status;

  const updatedIdea = await idea.save();

  res.json({
    message: 'Idea updated successfully',
    idea: updatedIdea
  });
});

// Delete idea
const deleteIdea = asyncHandler(async (req, res) => {
  const idea = await Idea.findById(req.params.id);
  if (!idea) {
    return res.status(404).json({ error: 'Idea not found' });
  }

  // Check permissions
  if (idea.innovator.toString() !== req.user._id.toString()) {
    return res.status(403).json({ error: 'Access denied' });
  }

  await idea.remove();

  res.json({ message: 'Idea deleted successfully' });
});

// Validate idea using AI
const validateIdea = asyncHandler(async (req, res) => {
  const { title, description, domain } = req.body;

  // Validate required fields
  if (!title || !description || !domain) {
    return res.status(400).json({ 
      error: 'Missing required fields: title, description, domain' 
    });
  }

  // Check user credits
  if (req.user.credits <= 0) {
    return res.status(400).json({ 
      error: 'Insufficient credits for validation' 
    });
  }

  try {
    // Call AI service to validate idea
    const validationResult = await validateIdeaService({
      title,
      description,
      domain,
      institution: req.user.college
    });

    // Create idea record
    const idea = await Idea.create({
      title,
      description,
      domain,
      innovator: req.user._id,
      college: req.user.college,
      status: 'validated',
      overallScore: validationResult.overallScore,
      validationOutcome: validationResult.validationOutcome
    });

    // Create report record
    const report = await Report.create({
      ...validationResult,
      idea: idea._id,
      innovator: req.user._id
    });

    // Update idea with report reference
    idea.report = report._id;
    await idea.save();

    // Deduct credit
    req.user.credits -= 1;
    await req.user.save();

    res.status(201).json({
      message: 'Idea validated successfully',
      idea,
      report
    });
  } catch (error) {
    console.error('Validation error:', error);
    res.status(500).json({ 
      error: 'Failed to validate idea',
      details: error.message 
    });
  }
});

// Get idea report
const getIdeaReport = asyncHandler(async (req, res) => {
  const idea = await Idea.findById(req.params.id).populate('report');
  
  if (!idea) {
    return res.status(404).json({ error: 'Idea not found' });
  }

  // Check permissions
  if (req.user.role !== 'admin' && req.user.role !== 'principal' && 
      idea.innovator.toString() !== req.user._id.toString()) {
    return res.status(403).json({ error: 'Access denied' });
  }

  if (!idea.report) {
    return res.status(404).json({ error: 'Report not found for this idea' });
  }

  res.json(idea.report);
});

// Generate report (regenerate)
const generateReport = asyncHandler(async (req, res) => {
  const idea = await Idea.findById(req.params.id);
  
  if (!idea) {
    return res.status(404).json({ error: 'Idea not found' });
  }

  // Check permissions
  if (idea.innovator.toString() !== req.user._id.toString()) {
    return res.status(403).json({ error: 'Access denied' });
  }

  // Check user credits
  if (req.user.credits <= 0) {
    return res.status(400).json({ 
      error: 'Insufficient credits for validation' 
    });
  }

  try {
    // Call AI service to validate idea
    const validationResult = await validateIdeaService({
      title: idea.title,
      description: idea.description,
      domain: idea.domain,
      institution: req.user.college
    });

    // Update idea scores
    idea.overallScore = validationResult.overallScore;
    idea.validationOutcome = validationResult.validationOutcome;
    idea.status = 'validated';
    await idea.save();

    // Create or update report
    let report;
    if (idea.report) {
      report = await Report.findByIdAndUpdate(
        idea.report,
        validationResult,
        { new: true }
      );
    } else {
      report = await Report.create({
        ...validationResult,
        idea: idea._id,
        innovator: req.user._id
      });
      
      // Update idea with report reference
      idea.report = report._id;
      await idea.save();
    }

    // Deduct credit
    req.user.credits -= 1;
    await req.user.save();

    res.json({
      message: 'Report generated successfully',
      idea,
      report
    });
  } catch (error) {
    console.error('Report generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate report',
      details: error.message 
    });
  }
});

module.exports = {
  getAllIdeas,
  getIdeaById,
  createIdea,
  updateIdea,
  deleteIdea,
  validateIdea,
  getIdeaReport,
  generateReport
};