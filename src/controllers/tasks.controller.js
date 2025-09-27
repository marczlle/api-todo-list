const Task = require("../models/task.model");

exports.getTasks = (req, res) => {
    const tasks = Task.getAll();
    res.json(tasks);
};

exports.createTask = (req, res) => {
    const { title } = req.body;
    const task = Task.create(title);
    res.status(201).json(task);
};

exports.updateTask = (req, res) => {
    const { id } = req.params;
    const { title } = req.body;
    const task = Task.update(id, title);
    res.json(task);
};

exports.deleteTask = (req, res) => {
    const { id } = req.params;
    Task.remove(id);
    res.status(204).send();
};
