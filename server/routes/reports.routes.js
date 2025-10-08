const express = require('express');
const router = express.Router();
const reportsController = require('../controllers/reports.controller');
const { authenticateToken, authorizeRole } = require('../middleware/auth.middleware');
const { ROLES } = require('../utils/constants');

// Report generation and retrieval
router.get('/', authenticateToken, reportsController.getAllReports);
router.get('/:id', authenticateToken, reportsController.getReportById);
router.post('/generate', authenticateToken, reportsController.generateReport);
router.get('/user/:userId', authenticateToken, reportsController.getUserReports);

// Admin only
router.delete('/:id', authenticateToken, authorizeRole([ROLES.ADMIN]), reportsController.deleteReport);

module.exports = router;