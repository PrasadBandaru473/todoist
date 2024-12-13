const { connectToDataBase } = require("./models/db");
const express = require("express");
const cors = require("cors");
const tasks = require("./routes/tasks");
const projects = require("./routes/projects");
const users = require("./routes/users");
const comments = require("./routes/comments");
const errorHandlerMiddleware = require("./middleware/errorHandler");
const notFound = require("./middleware/notFound");
const app = express();
process.on("uncaughtException", (error) => {
  console.error(
    `Caught exception: ${error.message}\nException origin: ${error.stack}`
  );
});
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection:", reason);
});
app.use(cors());
app.use(express.json());
app.use("/api/tasks", tasks);
app.use("/api/projects", projects);
app.use("/api/users", users);
app.use("/api/comments", comments);
app.use(notFound);
app.use(errorHandlerMiddleware);

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await connectToDataBase();
    app.listen(5000, () => console.log(`Server is listening on ${PORT}`));
  } catch (error) {
    console.log(error);
  }
})();
