/**
 * taskController.js
 * ---------------------------------------------------------------------------
 * Controllers hold the business logic for each route. They read the request,
 * talk to the model layer, and shape the response. Routes stay thin and just
 * point to these functions.
 * ---------------------------------------------------------------------------
 */

import taskModel from "../models/taskModel.js";

/**
 * GET /api/tasks
 * Returns every task in the store.
 */
async function getTasks(req, res) {
    const tasks = taskModel.getAllTasks();

    res.status(200).json({
        success: true,
        count: tasks.length,
        data: tasks,
    });
}

/**
 * GET /api/tasks/:id
 * Returns a single task by id, or 404 if it doesn't exist.
 */
async function getTask(req, res) {
    const id = Number(req.params.id);
    const task = taskModel.getTaskById(id);

    if (!task) {
        return res.status(404).json({
            success: false,
            message: `Task with id ${req.params.id} not found`,
        });
    }

    res.status(200).json({
        success: true,
        data: task,
    });
}

/**
 * POST /api/tasks
 * Creates a new task. Requires a non-empty "text" field in the body.
 */
async function createTask(req, res) {
    const { text } = req.body;

    // Validation: text must exist and must not be empty/whitespace-only.
    if (!text || typeof text !== "string" || text.trim() === "") {
        return res.status(400).json({
            success: false,
            message: "Task 'text' is required and cannot be empty",
        });
    }

    const newTask = taskModel.createTask(text.trim());

    res.status(201).json({
        success: true,
        data: newTask,
    });
}

/**
 * PUT /api/tasks/:id
 * Updates an existing task's text and/or completed status.
 */
async function updateTask(req, res) {
    const id = Number(req.params.id);
    const { text, completed } = req.body;

    // If text is being updated, it must not be empty.
    if (typeof text !== "undefined") {
        if (typeof text !== "string" || text.trim() === "") {
            return res.status(400).json({
                success: false,
                message: "Task 'text' cannot be empty",
            });
        }
    }

    // If completed is being updated, it must be a boolean.
    if (typeof completed !== "undefined" && typeof completed !== "boolean") {
        return res.status(400).json({
            success: false,
            message: "Task 'completed' must be a boolean",
        });
    }

    const updated = taskModel.updateTask(id, {
        text: typeof text !== "undefined" ? text.trim() : undefined,
        completed,
    });

    if (!updated) {
        return res.status(404).json({
            success: false,
            message: `Task with id ${req.params.id} not found`,
        });
    }

    res.status(200).json({
        success: true,
        data: updated,
    });
}

/**
 * DELETE /api/tasks/:id
 * Deletes a task by id. Returns 204 No Content on success.
 */
async function deleteTask(req, res) {
    const id = Number(req.params.id);
    const deleted = taskModel.deleteTask(id);

    if (!deleted) {
        return res.status(404).json({
            success: false,
            message: `Task with id ${req.params.id} not found`,
        });
    }

    // 204 responses must not include a body.
    res.status(204).send();
}

export default {
    getTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask,
};
