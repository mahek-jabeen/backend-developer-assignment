const Task = require('../models/Task');
const asyncHandler = require('../middleware/asyncHandler');

// @desc    Get all tasks
// @route   GET /api/v1/tasks
// @access  Private (users see their tasks, admins see all)
const getTasks = asyncHandler(async (req, res) => {
  // Build query
  let query = {};

  // If user is not admin, only show their tasks
  if (req.user.role !== 'admin') {
    query.createdBy = req.user._id;
  }

  // Filter by completion status
  if (req.query.completed !== undefined) {
    query.completed = req.query.completed === 'true';
  }

  // Filter by priority
  if (req.query.priority) {
    query.priority = req.query.priority;
  }

  // Filter by due date range
  if (req.query.dueBefore) {
    query.dueDate = { ...query.dueDate, $lte: new Date(req.query.dueBefore) };
  }

  if (req.query.dueAfter) {
    query.dueDate = { ...query.dueDate, $gte: new Date(req.query.dueAfter) };
  }

  // Search by title or description
  if (req.query.search) {
    query.$text = { $search: req.query.search };
  }

  // Pagination
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;

  // Sorting
  const sortField = req.query.sortBy || 'createdAt';
  const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;
  const sort = { [sortField]: sortOrder };

  const tasks = await Task.find(query)
    .populate({
      path: 'createdBy',
      select: 'name email'
    })
    .sort(sort)
    .skip(startIndex)
    .limit(limit);

  const total = await Task.countDocuments(query);

  // Pagination result
  const pagination = {};
  if (endIndex < total) {
    pagination.next = {
      page: page + 1,
      limit
    };
  }

  if (startIndex > 0) {
    pagination.prev = {
      page: page - 1,
      limit
    };
  }

  // Add statistics for admin users
  let stats = {};
  if (req.user.role === 'admin') {
    stats = {
      total: await Task.countDocuments(),
      completed: await Task.countDocuments({ completed: true }),
      pending: await Task.countDocuments({ completed: false }),
      byPriority: {
        low: await Task.countDocuments({ priority: 'low' }),
        medium: await Task.countDocuments({ priority: 'medium' }),
        high: await Task.countDocuments({ priority: 'high' })
      }
    };
  } else {
    stats = {
      total: await Task.countDocuments({ createdBy: req.user._id }),
      completed: await Task.countDocuments({ createdBy: req.user._id, completed: true }),
      pending: await Task.countDocuments({ createdBy: req.user._id, completed: false })
    };
  }

  res.status(200).json({
    success: true,
    count: tasks.length,
    total,
    pagination,
    stats,
    data: tasks
  });
});

// @desc    Get single task
// @route   GET /api/v1/tasks/:id
// @access  Private (user can access their own tasks, admin can access all)
const getTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      error: 'Task not found'
    });
  }

  // Check if user owns the task or is admin
  if (task.createdBy._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      error: 'Not authorized to access this task'
    });
  }

  res.status(200).json({
    success: true,
    data: task
  });
});

// @desc    Create task
// @route   POST /api/v1/tasks
// @access  Private
const createTask = asyncHandler(async (req, res) => {
  // Add user to request body
  req.body.createdBy = req.user._id;

  // Convert dueDate string to Date if provided
  if (req.body.dueDate) {
    req.body.dueDate = new Date(req.body.dueDate);
  }

  const task = await Task.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Task created successfully',
    data: task
  });
});

// @desc    Update task
// @route   PUT /api/v1/tasks/:id
// @access  Private (user can update their own tasks, admin can update all)
const updateTask = asyncHandler(async (req, res) => {
  let task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      error: 'Task not found'
    });
  }

  // Check if user owns the task or is admin
  if (task.createdBy._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      error: 'Not authorized to update this task'
    });
  }

  // Convert dueDate string to Date if provided
  if (req.body.dueDate) {
    req.body.dueDate = new Date(req.body.dueDate);
  }

  task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  res.status(200).json({
    success: true,
    message: 'Task updated successfully',
    data: task
  });
});

// @desc    Delete task
// @route   DELETE /api/v1/tasks/:id
// @access  Private (user can delete their own tasks, admin can delete all)
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      error: 'Task not found'
    });
  }

  // Check if user owns the task or is admin
  if (task.createdBy._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      error: 'Not authorized to delete this task'
    });
  }

  await task.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Task deleted successfully',
    data: {}
  });
});

// @desc    Toggle task completion
// @route   PATCH /api/v1/tasks/:id/toggle
// @access  Private
const toggleTaskCompletion = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      error: 'Task not found'
    });
  }

  // Check if user owns the task or is admin
  if (task.createdBy._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      error: 'Not authorized to update this task'
    });
  }

  task.completed = !task.completed;
  await task.save();

  res.status(200).json({
    success: true,
    message: `Task marked as ${task.completed ? 'completed' : 'pending'}`,
    data: task
  });
});

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  toggleTaskCompletion
};
