const express = require("express");
const router = express.Router();

const taskController = require("../controllers/task.controller");

// routes
router.post("/", taskController.createTask);
router.get("/", taskController.getTasks);
router.put("/:id", taskController.updateTask);

module.exports = router;