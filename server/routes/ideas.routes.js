const express = require('express');
const router = express.Router();
const ideasController = require('../controllers/ideas.controller');
const { authenticateToken, authorizeRole } = require('../middleware/auth.middleware');
const { ROLES } = require('../utils/constants');

// Public routes
router.post('/validate', ideasController.validateIdea);

// Protected routes
router.get('/', authenticateToken, ideasController.getAllIdeas);
router.get('/:id', authenticateToken, ideasController.getIdeaById);
router.post('/', authenticateToken, ideasController.createIdea);
router.put('/:id', authenticateToken, ideasController.updateIdea);
router.delete('/:id', authenticateToken, authorizeRole([ROLES.ADMIN, ROLES.PRINCIPAL]), ideasController.deleteIdea);

// Idea reports
router.get('/:id/report', authenticateToken, ideasController.getIdeaReport);
router.post('/:id/generate-report', authenticateToken, ideasController.generateReport);

module.exports = router;