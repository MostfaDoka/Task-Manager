const Task = require("../models/task.model");
const AppError = require("../utils/appError");

const getAllTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({userId: req.user._id});
    res.status(200).json({ status: "success", data: { tasks } });
  } catch (err) {
    next(err);
  }
};

const addTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;
    const newTask = await Task.create({
      title, description, status, priority, dueDate,
      userId: req.user._id,
    })
    res.status(201).json({ status: "success", data: { newTask } });
  } catch (err) {
    next(err);
  }
};

const getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({_id: req.params.id , userId: req.user._id});
    if (!task) {
      return next(new AppError("task not found", 404));
    }
    res.status(200).json({ status: "success", data: { task } });
  } catch (err) {
    next(err);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;
    const updatedTask = await Task.findOneAndUpdate({_id:req.params.id,userId:req.user._id}, 
      { title, description, status, priority, dueDate }, {
      new: true,
      runValidators: true,
    });
    if (!updatedTask) {
      return next(new AppError("Task not found", 404));
    }
    res.status(200).json({ status: "success", data: { updatedTask } });
  } catch (err) {
    next(err);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const delTask = await Task.findOneAndDelete({_id:req.params.id,userId:req.user._id});
    if (!delTask) {
      return next(new AppError("Task not found", 404));
    }
    res
      .status(200)
      .json({ status: "success", data: { delTask } });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllTasks,
  addTask,
  getTask,
  updateTask,
  deleteTask,
};