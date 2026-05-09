const express = require('express');
const router = express.Router();
const {
  getExamples,
  getExample,
  createExample,
  updateExample,
  deleteExample
} = require('../controllers/exampleController');
const { protect } = require('../middleware/auth');
const { validateExample } = require('../middleware/validation');

// Public routes
router.get('/', getExamples);
router.get('/:id', getExample);

// Protected routes
router.post('/', protect, validateExample, createExample);
router.put('/:id', protect, validateExample, updateExample);
router.delete('/:id', protect, deleteExample);

module.exports = router;
