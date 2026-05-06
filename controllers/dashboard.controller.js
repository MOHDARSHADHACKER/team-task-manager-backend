const Task = require("../models/tasks.model");

exports.getStats = async (req, res) => {
  try {
    const tasks = await Task.find();

    const total = tasks.length;
    const completed = tasks.filter(t => t.status === "done").length;
    const pending = tasks.filter(t => t.status !== "done").length;
    const overdue = tasks.filter(
      t => new Date(t.deadline) < new Date() && t.status !== "done"
    ).length;

    res.json({ total, completed, pending, overdue });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};