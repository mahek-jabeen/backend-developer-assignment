const Example = require('../models/Example');
const asyncHandler = require('../middleware/asyncHandler');

// @desc    Get all examples
// @route   GET /api/v1/examples
// @access  Public
const getExamples = asyncHandler(async (req, res) => {
  // Build query
  let query = {};

  // Filter by category
  if (req.query.category) {
    query.category = req.query.category;
  }

  // Filter by active status
  if (req.query.isActive !== undefined) {
    query.isActive = req.query.isActive === 'true';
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

  const examples = await Example.find(query)
    .populate('createdBy', 'name email')
    .sort({ createdAt: -1 })
    .skip(startIndex)
    .limit(limit);

  const total = await Example.countDocuments(query);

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

  res.status(200).json({
    success: true,
    count: examples.length,
    total,
    pagination,
    data: examples
  });
});

// @desc    Get single example
// @route   GET /api/v1/examples/:id
// @access  Public
const getExample = asyncHandler(async (req, res) => {
  const example = await Example.findById(req.params.id)
    .populate('createdBy', 'name email');

  if (!example) {
    return res.status(404).json({
      success: false,
      error: 'Example not found'
    });
  }

  res.status(200).json({
    success: true,
    data: example
  });
});

// @desc    Create example
// @route   POST /api/v1/examples
// @access  Private
const createExample = asyncHandler(async (req, res) => {
  // Add user to req.body
  req.body.createdBy = req.user._id;

  const example = await Example.create(req.body);

  const populatedExample = await Example.findById(example._id)
    .populate('createdBy', 'name email');

  res.status(201).json({
    success: true,
    data: populatedExample
  });
});

// @desc    Update example
// @route   PUT /api/v1/examples/:id
// @access  Private
const updateExample = asyncHandler(async (req, res) => {
  let example = await Example.findById(req.params.id);

  if (!example) {
    return res.status(404).json({
      success: false,
      error: 'Example not found'
    });
  }

  // Check if user owns the example or is admin
  if (example.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      error: 'Not authorized to update this example'
    });
  }

  example = await Example.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  }).populate('createdBy', 'name email');

  res.status(200).json({
    success: true,
    data: example
  });
});

// @desc    Delete example
// @route   DELETE /api/v1/examples/:id
// @access  Private
const deleteExample = asyncHandler(async (req, res) => {
  const example = await Example.findById(req.params.id);

  if (!example) {
    return res.status(404).json({
      success: false,
      error: 'Example not found'
    });
  }

  // Check if user owns the example or is admin
  if (example.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      error: 'Not authorized to delete this example'
    });
  }

  await example.deleteOne();

  res.status(200).json({
    success: true,
    data: {}
  });
});

module.exports = {
  getExamples,
  getExample,
  createExample,
  updateExample,
  deleteExample
};
