const Task = require("../models/tasks.model");
// ✅ CREATE TASK
exports.createTask = async (req, res) => {
  try {
    const { title, description, projectId, userId, deadline } = req.body;

    const task = new Task({
      title,
      description,
      projectId,
      assignedTo: userId,
      deadline
    });

    await task.save();

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ GET ALL TASKS
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate("assignedTo", "username email")
      .populate("projectId", "title");

    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ UPDATE STATUS
exports.updateTask = async (req, res) => {
  try {
    const { status } = req.body;

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};