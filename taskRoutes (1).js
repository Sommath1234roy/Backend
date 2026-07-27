/**
 * taskRoutes.js
 * ---------------------------------------------------------------------------
 * Defines the /api/tasks routes and wires them to their controller
 * functions. Kept intentionally thin — no logic lives here.
 * ---------------------------------------------------------------------------
 */

import { Router } from "express";
import taskController from "../controllers/taskController.js";

const router = Router();

router.get("/", taskController.getTasks);
router.get("/:id", taskController.getTask);
router.post("/", taskController.createTask);
router.put("/:id", taskController.updateTask);
router.delete("/:id", taskController.deleteTask);

export default router;
