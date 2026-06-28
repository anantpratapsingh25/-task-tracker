const express = require('express');
const { body, query, param, validationResult } = require('express-validator');
const Task = require('../models/Task');

const router = express.Router();

// Validation middleware helper
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(e => ({ field: e.path, message: e.msg }))
    });
  }
  next();
};

// Validation rules
const taskValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ min: 3, max: 100 }).withMessage('Title must be 3–100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),
  body('status')
    .optional()
    .isIn(['todo', 'in-progress', 'completed']).withMessage('Invalid status'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high']).withMessage('Invalid priority'),
  body('dueDate')
    .optional({ nullable: true })
    .isISO8601().withMessage('Due date must be a valid date'),
  body('tags')
    .optional()
    .isArray().withMessage('Tags must be an array')
];

// ─────────────────────────────────────────────
// GET /api/tasks  — list all tasks with filter/sort/search
// ─────────────────────────────────────────────
router.get(
  '/',
  [
    query('status').optional().isIn(['todo', 'in-progress', 'completed']),
    query('priority').optional().isIn(['low', 'medium', 'high']),
    query('sort').optional().isIn(['createdAt', '-createdAt', 'dueDate', '-dueDate', 'title', '-title', 'priority']),
    query('search').optional().trim()
  ],
  validate,
  async (req, res) => {
    try {
      const { status, priority, sort = '-createdAt', search } = req.query;
      const filter = {};

      if (status) filter.status = status;
      if (priority) filter.priority = priority;
      if (search) {
        filter.$or = [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } }
        ];
      }

      const tasks = await Task.find(filter).sort(sort).lean();

      // Summary counts
      const [todoCount, inProgressCount, completedCount] = await Promise.all([
        Task.countDocuments({ status: 'todo' }),
        Task.countDocuments({ status: 'in-progress' }),
        Task.countDocuments({ status: 'completed' })
      ]);

      res.json({
        success: true,
        count: tasks.length,
        summary: { todo: todoCount, inProgress: inProgressCount, completed: completedCount },
        data: tasks
      });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Server error', error: err.message });
    }
  }
);

// ─────────────────────────────────────────────
// GET /api/tasks/:id  — get single task
// ─────────────────────────────────────────────
router.get(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid task ID')],
  validate,
  async (req, res) => {
    try {
      const task = await Task.findById(req.params.id);
      if (!task) {
        return res.status(404).json({ success: false, message: 'Task not found' });
      }
      res.json({ success: true, data: task });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Server error', error: err.message });
    }
  }
);

// ─────────────────────────────────────────────
// POST /api/tasks  — create new task
// ─────────────────────────────────────────────
router.post('/', taskValidation, validate, async (req, res) => {
  try {
    const { title, description, status, priority, dueDate, tags } = req.body;
    const task = await Task.create({ title, description, status, priority, dueDate, tags });
    res.status(201).json({ success: true, message: 'Task created', data: task });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

// ─────────────────────────────────────────────
// PUT /api/tasks/:id  — full update
// ─────────────────────────────────────────────
router.put(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid task ID'), ...taskValidation],
  validate,
  async (req, res) => {
    try {
      const { title, description, status, priority, dueDate, tags } = req.body;
      const task = await Task.findByIdAndUpdate(
        req.params.id,
        { title, description, status, priority, dueDate, tags },
        { new: true, runValidators: true }
      );
      if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
      res.json({ success: true, message: 'Task updated', data: task });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Server error', error: err.message });
    }
  }
);

// ─────────────────────────────────────────────
// PATCH /api/tasks/:id  — partial update (e.g. just status)
// ─────────────────────────────────────────────
router.patch(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid task ID'),
    body('status').optional().isIn(['todo', 'in-progress', 'completed']),
    body('priority').optional().isIn(['low', 'medium', 'high'])
  ],
  validate,
  async (req, res) => {
    try {
      const updates = req.body;
      const task = await Task.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
      if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
      res.json({ success: true, message: 'Task updated', data: task });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Server error', error: err.message });
    }
  }
);

// ─────────────────────────────────────────────
// DELETE /api/tasks/:id  — delete task
// ─────────────────────────────────────────────
router.delete(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid task ID')],
  validate,
  async (req, res) => {
    try {
      const task = await Task.findByIdAndDelete(req.params.id);
      if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
      res.json({ success: true, message: 'Task deleted', data: { id: req.params.id } });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Server error', error: err.message });
    }
  }
);

// ─────────────────────────────────────────────
// DELETE /api/tasks  — delete all completed tasks
// ─────────────────────────────────────────────
router.delete('/', async (_req, res) => {
  try {
    const result = await Task.deleteMany({ status: 'completed' });
    res.json({ success: true, message: `Deleted ${result.deletedCount} completed tasks` });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

module.exports = router;
