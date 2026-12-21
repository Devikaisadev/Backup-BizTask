
import { db } from '../prisma/db.js';

// GET: All tasks
export const getAllTasks = async (req, res) => {
  try {
    const tasks = await db.orm.public.Task
      .select(
        'id',
        'taskId',
        'title',
        'description',
        'department',
        'priority',
        'status',
        'startDate',
        'dueDate',
        'clientApprovalRequired',
        'createdAt',
        'updatedAt'
      )
      .all();

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch tasks.',
    });
  }
};

// GET: Single task by ID
export const getTaskById = async (req, res) => {
  try {
    const task = await db.orm.public.Task
      .where({ id: req.params.id })
      .first();

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.',
      });
    }

    res.status(200).json({
      success: true,
      task,
    });
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch task.',
    });
  }
};

// POST: Create task
export const createTask = async (req, res) => {
  try {
    const {
      taskId,
      title,
      description,
      department,
      clientId,
      projectId,
      teamId,
      teamLeadId,
      employeeId,
      priority,
      startDate,
      dueDate,
      clientApprovalRequired,
    } = req.body;

    if (!taskId || !title || !department || !teamLeadId || !dueDate) {
      return res.status(400).json({
        success: false,
        message: 'Task ID, title, department, team lead and due date are required.',
      });
    }

    const task = await db.orm.public.Task.create({
      taskId,
      title,
      description: description || null,
      department,
      clientId: clientId || null,
      projectId: projectId || null,
      teamId: teamId || null,
      teamLeadId,
      employeeId: employeeId || null,
      priority: priority || 'medium',
      dueDate: new Date(dueDate),
      startDate: startDate ? new Date(startDate) : null,
      clientApprovalRequired: Boolean(clientApprovalRequired),
      createdById: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: 'Task created successfully.',
      task,
    });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create task.',
    });
  }
};


export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    const allowedFields = [
      'title',
      'description',
      'department',
      'clientId',
      'projectId',
      'teamId',
      'teamLeadId',
      'employeeId',
      'priority',
      'status',
      'startDate',
      'dueDate',
      'clientApprovalRequired',
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (updates.startDate) {
      updates.startDate = new Date(updates.startDate);
    }

    if (updates.dueDate) {
      updates.dueDate = new Date(updates.dueDate);
    }

    const existingTask = await db.orm.public.Task
      .where({ id })
      .first();

    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.',
      });
    }

    const task = await db.orm.public.Task
      .where({ id })
      .updateFirst(updates);

    res.status(200).json({
      success: true,
      message: 'Task updated successfully.',
      task,
    });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update task.',
    });
  }
};

