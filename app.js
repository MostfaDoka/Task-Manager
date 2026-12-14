const express = require("express");
require("dotenv").config();
const helmet = require("helmet");

const mongoose = require("mongoose")
const taskRouter = require("./routers/tasks.router"); 
const userRouter = require("./routers/users.router"); 
const globalErrorHandler = require("./middlewares/error.middleware");

const app = express()
const PORT = process.env.PORT || 3000;
app.use(helmet())
app.use(express.json())

app.use("/api/tasks" , taskRouter)
app.use("/api/users" , userRouter)
app.use(globalErrorHandler)

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    console.log("Database connected successfully");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to database:", error.message);
    process.exit(1);
  }
};

startServer();
