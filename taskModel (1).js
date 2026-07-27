/**
 * taskModel.js
 * ---------------------------------------------------------------------------
 * In-memory "database" for tasks.
 *
 * There is no real database in this project — tasks are stored in a simple
 * JavaScript array that lives in server memory. This means all data is lost
 * whenever the server restarts. This module encapsulates that array and
 * exposes small helper functions so the rest of the app never touches the
 * array directly (keeps things modular and easy to swap for a real DB later).
 * ---------------------------------------------------------------------------
 */

// The in-memory array acting as our "table" of tasks.
let tasks = [];

// Auto-incrementing id counter (simulates an auto-increment primary key).
let nextId = 1;

/**
 * Get all tasks.
 * @returns {Array<Object>} array of all tasks
 */
function getAllTasks() {
    return tasks;
}

/**
 * Find a single task by its id.
 * @param {number} id
 * @returns {Object|undefined}
 */
function getTaskById(id) {
    return tasks.find((task) => task.id === id);
}

/**
 * Create and store a new task.
 * @param {string} text
 * @returns {Object} the newly created task
 */
function createTask(text) {
    const newTask = {
        id: nextId++,
        text,
        completed: false,
        createdAt: new Date().toISOString(),
    };

    tasks.push(newTask);
    return newTask;
}

/**
 * Update an existing task by id.
 * @param {number} id
 * @param {Object} updates - fields to update (text, completed)
 * @returns {Object|null} the updated task, or null if not found
 */
function updateTask(id, updates) {
    const task = getTaskById(id);

    if (!task) {
        return null;
    }

    if (typeof updates.text !== "undefined") {
        task.text = updates.text;
    }

    if (typeof updates.completed !== "undefined") {
        task.completed = updates.completed;
    }

    return task;
}

/**
 * Delete a task by id.
 * @param {number} id
 * @returns {boolean} true if a task was deleted, false if not found
 */
function deleteTask(id) {
    const index = tasks.findIndex((task) => task.id === id);

    if (index === -1) {
        return false;
    }

    tasks.splice(index, 1);
    return true;
}

export default {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
};
