const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Node.js Express API',
      version: '1.0.0',
      description: 'A scalable Node.js backend with authentication and task management',
      contact: {
        name: 'API Support',
        email: 'support@example.com'
      }
    },
    servers: [
      {
        url: process.env.NODE_ENV === 'production' 
          ? 'https://your-domain.com' 
          : `http://localhost:${process.env.PORT || 3000}`,
        description: process.env.NODE_ENV === 'production' ? 'Production server' : 'Development server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'JWT Authorization header using the Bearer scheme. Example: "Authorization: Bearer {token}"'
        }
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              description: 'User ID'
            },
            name: {
              type: 'string',
              description: 'User name',
              example: 'John Doe'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'User email',
              example: 'john@example.com'
            },
            role: {
              type: 'string',
              enum: ['user', 'admin'],
              description: 'User role',
              example: 'user'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'User creation date'
            }
          }
        },
        Task: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              description: 'Task ID'
            },
            title: {
              type: 'string',
              description: 'Task title',
              example: 'Complete Task API'
            },
            description: {
              type: 'string',
              description: 'Task description',
              example: 'Create a complete task CRUD API with authentication'
            },
            completed: {
              type: 'boolean',
              description: 'Task completion status',
              example: false
            },
            priority: {
              type: 'string',
              enum: ['low', 'medium', 'high'],
              description: 'Task priority',
              example: 'medium'
            },
            dueDate: {
              type: 'string',
              format: 'date-time',
              description: 'Task due date',
              nullable: true
            },
            createdBy: {
              $ref: '#/components/schemas/User'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Task creation date'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Task last update date'
            },
            daysUntilDue: {
              type: 'integer',
              description: 'Days until task is due',
              nullable: true
            }
          }
        },
        AuthResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true
            },
            message: {
              type: 'string',
              example: 'User registered successfully'
            },
            data: {
              type: 'object',
              properties: {
                _id: {
                  type: 'string'
                },
                name: {
                  type: 'string'
                },
                email: {
                  type: 'string'
                },
                role: {
                  type: 'string'
                },
                token: {
                  type: 'string',
                  description: 'JWT authentication token'
                }
              }
            }
          }
        },
        TaskResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true
            },
            message: {
              type: 'string',
              example: 'Task created successfully'
            },
            data: {
              oneOf: [
                {
                  type: 'object',
                  properties: {
                    task: {
                      $ref: '#/components/schemas/Task'
                    }
                  }
                },
                {
                  $ref: '#/components/schemas/Task'
                }
              ]
            }
          }
        },
        TasksListResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true
            },
            count: {
              type: 'integer',
              description: 'Number of tasks in current page'
            },
            total: {
              type: 'integer',
              description: 'Total number of tasks'
            },
            pagination: {
              type: 'object',
              properties: {
                next: {
                  type: 'object',
                  properties: {
                    page: {
                      type: 'integer'
                    },
                    limit: {
                      type: 'integer'
                    }
                  }
                },
                prev: {
                  type: 'object',
                  properties: {
                    page: {
                      type: 'integer'
                    },
                    limit: {
                      type: 'integer'
                    }
                  }
                }
              }
            },
            stats: {
              type: 'object',
              properties: {
                total: {
                  type: 'integer'
                },
                completed: {
                  type: 'integer'
                },
                pending: {
                  type: 'integer'
                }
              }
            },
            data: {
              type: 'array',
              items: {
                $ref: '#/components/schemas/Task'
              }
            }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            error: {
              type: 'string',
              description: 'Error message',
              example: 'Validation error'
            },
            details: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  type: {
                    type: 'string'
                  },
                  value: {
                    type: 'string'
                  },
                  msg: {
                    type: 'string'
                  },
                  path: {
                    type: 'string'
                  },
                  location: {
                    type: 'string'
                  }
                }
              }
            }
          }
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: [
    './routes/*.js',
    './controllers/*.js',
    './models/*.js'
  ]
};

const specs = swaggerJsdoc(options);

module.exports = {
  swaggerUi,
  specs
};
