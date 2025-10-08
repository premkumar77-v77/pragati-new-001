const express = require('express');
const router = express.Router();
const usersController = require('../controllers/users.controller');
const { authenticateToken, authorizeRole } = require('../middleware/auth.middleware');
const { ROLES } = require('../utils/constants');

// User profile routes
router.get('/profile', authenticateToken, usersController.getProfile);
router.put('/profile', authenticateToken, usersController.updateProfile);

// User management (admin only)
router.get('/', authenticateToken, authorizeRole([ROLES.ADMIN, ROLES.PRINCIPAL]), usersController.getAllUsers);
router.get('/:id', authenticateToken, authorizeRole([ROLES.ADMIN, ROLES.PRINCIPAL]), usersController.getUserById);
router.put('/:id', authenticateToken, authorizeRole([ROLES.ADMIN, ROLES.PRINCIPAL]), usersController.updateUser);
router.delete('/:id', authenticateToken, authorizeRole([ROLES.ADMIN, ROLES.PRINCIPAL]), usersController.deleteUser);

// User ideas
router.get('/:id/ideas', authenticateToken, usersController.getUserIdeas);

module.exports = router;