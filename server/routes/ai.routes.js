const express = require('express');
const router = express.Router();
const aiController = require('../controllers/ai.controller');
const { authenticateToken, authorizeRole } = require('../middleware/auth.middleware');
const { ROLES } = require('../utils/constants');

// AI validation routes
router.post('/validate-idea', authenticateToken, aiController.validateIdea);
router.post('/generate-report', authenticateToken, aiController.generateValidationReport);
router.post('/summarize-data', authenticateToken, authorizeRole([ROLES.ADMIN, ROLES.PRINCIPAL]), aiController.summarizeValidationData);
router.post('/generate-html-report', authenticateToken, aiController.generateHtmlReport);

module.exports = router;