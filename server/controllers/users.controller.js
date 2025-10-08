const User = require('../models/User');
const Idea = require('../models/Idea');
const { asyncHandler } = require('../middleware/validation.middleware');

// Get user profile
const getProfile = asyncHandler(async (req, res) => {
  res.json(req.user);
});

// Update user profile
const updateProfile = asyncHandler(async (req, res) => {
  const { name, email, college, department, profile } = req.body;

  // Check if email is being changed and if it's already taken
  if (email && email !== req.user.email) {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already in use' });
    }
  }

  // Update user fields
  req.user.name = name || req.user.name;
  req.user.email = email || req.user.email;
  req.user.college = college || req.user.college;
  req.user.department = department || req.user.department;
  
  if (profile) {
    req.user.profile = {
      ...req.user.profile,
      ...profile
    };
  }

  const updatedUser = await req.user.save();

  res.json({
    message: 'Profile updated successfully',
    user: updatedUser
  });
});

// Get all users (admin only)
const getAllUsers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, role } = req.query;
  
  // Build filter
  const filter = {};
  if (role) filter.role = role;

  const users = await User.find(filter)
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .sort({ createdAt: -1 });

  const total = await User.countDocuments(filter);

  res.json({
    users,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    total
  });
});

// Get user by ID (admin only)
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json(user);
});

// Update user (admin only)
const updateUser = asyncHandler(async (req, res) => {
  const { name, email, role, college, department, credits, isActive } = req.body;

  const user = await User.findById(req.params.id);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  // Check if email is being changed and if it's already taken
  if (email && email !== user.email) {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already in use' });
    }
  }

  // Update user fields
  user.name = name || user.name;
  user.email = email || user.email;
  if (role) user.role = role;
  user.college = college || user.college;
  user.department = department || user.department;
  if (credits !== undefined) user.credits = credits;
  if (isActive !== undefined) user.isActive = isActive;

  const updatedUser = await user.save();

  res.json({
    message: 'User updated successfully',
    user: updatedUser
  });
});

// Delete user (admin only)
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  // Prevent deleting self
  if (user._id.toString() === req.user._id.toString()) {
    return res.status(400).json({ error: 'Cannot delete your own account' });
  }

  await user.remove();

  res.json({ message: 'User deleted successfully' });
});

// Get user's ideas
const getUserIdeas = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, status } = req.query;
  
  // Build filter
  const filter = { innovator: req.params.id };
  if (status) filter.status = status;

  const ideas = await Idea.find(filter)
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

module.exports = {
  getProfile,
  updateProfile,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserIdeas
};