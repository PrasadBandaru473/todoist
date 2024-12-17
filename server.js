const {
  authenticateUser,
  authenticateAdmin,
} = require("./middleware/authenticate");
const { connectToDataBase } = require("./models/db");
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const errorHandlerMiddleware = require("./middleware/errorHandler");
const notFound = require("./middleware/notFound");
const auth = require("./routes/auth");
const tasks = require("./routes/tasks");
const projects = require("./routes/projects");
const users = require("./routes/users");
const comments = require("./routes/comments");
const logger = require("./logger");
const app = express();
process.on("uncaughtException", (error) => {
  logger.error(`Uncaught Exception: ${error.message}`, { stack: error.stack });
});
process.on("unhandledRejection", (reason, promise) => {
  logger.error("Unhandled Rejection:", { reason });
});
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/api/auth", auth);
app.use("/api/users", authenticateAdmin, users);
app.use("/api/projects", authenticateUser, projects);
app.use("/api/tasks", authenticateUser, tasks);
app.use("/api/comments", authenticateUser, comments);
app.use(notFound);
app.use(errorHandlerMiddleware);

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await connectToDataBase();
    app.listen(5000, () => logger.info(`Server is listening on ${PORT}`));
  } catch (error) {
    logger.error(error);
  }
})();
