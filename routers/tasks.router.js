const express = require("express");
const router = express.Router();
const taskController = require("../controllers/task.controller");
const protect = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validation.middleware");

const { createTaskValidator , updateTaskValidator } = require("../validators/task.validator");

router.use(protect);
router
  .route("/")
  .get(taskController.getAllTasks)
  .post(createTaskValidator,validate,taskController.addTask);

router
  .route("/:id")
  .get(taskController.getTask)
  .patch(updateTaskValidator,validate,taskController.updateTask)
  .delete(taskController.deleteTask);


module.exports = router;
