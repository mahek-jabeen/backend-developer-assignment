const express = require('express');
const router = express.Router();

// Import route modules
const authRoutes = require('./authRoutes');
const userRoutes = require('./userRoutes');
const exampleRoutes = require('./exampleRoutes');
const taskRoutes = require('./taskRoutes');

// Mount routes
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/examples', exampleRoutes);
router.use('/tasks', taskRoutes);

/**
 * @swagger
 * /api/v1:
 *   get:
 *     summary: Get API information
 *     description: Returns information about the API and available endpoints
 *     tags: [General]
 *     responses:
 *       200:
 *         description: API information retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: API v1 is running
 *                 version:
 *                   type: string
 *                   example: 1.0.0
 *                 endpoints:
 *                   type: object
 *                   properties:
 *                     auth:
 *                       type: object
 *                       properties:
 *                         register:
 *                           type: string
 *                           example: /api/v1/auth/register
 *                         login:
 *                           type: string
 *                           example: /api/v1/auth/login
 *                     users:
 *                       type: string
 *                       example: /api/v1/users
 *                     examples:
 *                       type: string
 *                       example: /api/v1/examples
 *                     tasks:
 *                       type: object
 *                       properties:
 *                         getAll:
 *                           type: string
 *                           example: /api/v1/tasks
 *                         create:
 *                           type: string
 *                           example: /api/v1/tasks
 *                         getOne:
 *                           type: string
 *                           example: /api/v1/tasks/:id
 *                         update:
 *                           type: string
 *                           example: /api/v1/tasks/:id
 *                         delete:
 *                           type: string
 *                           example: /api/v1/tasks/:id
 *                         toggle:
 *                           type: string
 *                           example: /api/v1/tasks/:id/toggle
 */
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'API v1 is running',
    version: '1.0.0',
    endpoints: {
      auth: {
        register: '/api/v1/auth/register',
        login: '/api/v1/auth/login'
      },
      users: '/api/v1/users',
      examples: '/api/v1/examples',
      tasks: {
        getAll: '/api/v1/tasks',
        create: '/api/v1/tasks',
        getOne: '/api/v1/tasks/:id',
        update: '/api/v1/tasks/:id',
        delete: '/api/v1/tasks/:id',
        toggle: '/api/v1/tasks/:id/toggle'
      }
    }
  });
});

module.exports = router;
