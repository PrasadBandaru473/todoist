const { connectToDataBase } = require("./models/db");
const express = require("express");
const cors = require("cors");
const tasks = require("./routes/tasks");
const errorHandlerMiddleware = require("./middleware/errorHandler");
const app = express();
const notFound = require("./middleware/notFound");
app.use(cors());
app.use(express.json());
app.use("/api/tasks", tasks);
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
