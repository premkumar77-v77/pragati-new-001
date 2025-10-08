const { asyncHandler } = require('../middleware/validation.middleware');
const { 
  generateValidationReport,
  summarizeValidationData,
  generateHtmlReport
} = require('../services/ai.service');

// Validate idea using AI
const validateIdea = asyncHandler(async (req, res) => {
  const { title, description, domain } = req.body;

  if (!title || !description || !domain) {
    return res.status(400).json({ 
      error: 'Missing required fields: title, description, domain' 
    });
  }

  try {
    const result = await generateValidationReport({
      ideaName: title,
      ideaConcept: description,
      category: domain,
      institution: req.user.college,
      ideaId: `IDEA-${Date.now()}`,
      validationId: `VALID-${Date.now()}-001`
    });

    res.json({
      message: 'Idea validated successfully',
      report: result
    });
  } catch (error) {
    console.error('AI validation error:', error);
    res.status(500).json({ 
      error: 'Failed to validate idea with AI',
      details: error.message 
    });
  }
});

// Generate validation report
const generateValidationReport = asyncHandler(async (req, res) => {
  const { ideaId, validationId, ideaName, ideaConcept, category, institution } = req.body;

  try {
    const result = await generateValidationReport({
      ideaId,
      validationId,
      ideaName,
      ideaConcept,
      category,
      institution
    });

    res.json({
      message: 'Validation report generated successfully',
      report: result
    });
  } catch (error) {
    console.error('Report generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate validation report',
      details: error.message 
    });
  }
});

// Summarize validation data
const summarizeValidationData = asyncHandler(async (req, res) => {
  const { validationData, query } = req.body;

  try {
    const result = await summarizeValidationData({
      validationData,
      query
    });

    res.json({
      message: 'Validation data summarized successfully',
      summary: result
    });
  } catch (error) {
    console.error('Data summarization error:', error);
    res.status(500).json({ 
      error: 'Failed to summarize validation data',
      details: error.message 
    });
  }
});

// Generate HTML report
const generateHtmlReport = asyncHandler(async (req, res) => {
  const { title, introduction, dataSummary, scores, explanations, assumptions, diagramDataUri } = req.body;

  try {
    const result = await generateHtmlReport({
      title,
      introduction,
      dataSummary,
      scores,
      explanations,
      assumptions,
      diagramDataUri
    });

    res.json({
      message: 'HTML report generated successfully',
      htmlReport: result.htmlReport
    });
  } catch (error) {
    console.error('HTML report generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate HTML report',
      details: error.message 
    });
  }
});

module.exports = {
  validateIdea,
  generateValidationReport,
  summarizeValidationData,
  generateHtmlReport
};