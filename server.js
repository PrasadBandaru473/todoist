const express = require("express");
const cors = require("cors");
const app = express();
const { pool, connectToDataBase } = require("./models/db");

app.use(cors());
app.use(express.json());

app.get("/insert", (req, res) => {
  (async () => {
    try {
      const result = await pool.query(
        "INSERT INTO tasks (content,description,due_date) VALUES ($1,$2,$3)",
        ["test", "task added", "12-13-2024"]
      );
      res.json(result);
    } catch (error) {
        
      res.json(error);
    }
  })();
});

const PORT = process.env.PORT || 5000;
(async () => {
  await connectToDataBase();
  app.listen(5000, () => console.log(`Server is listening on ${PORT}`));
})();
