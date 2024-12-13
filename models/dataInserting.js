const { pool } = require("./db");
async function insertUsers() {
  for (let i = 1; i <= 1; i++) {
    let name = "user" + i;
    let email = `useremail${i}@gmail.com`;
    const queryResult = await pool.query(
      "INSERT INTO users (name,email) VALUES ($1,$2,$3) RETURNING *",
      [name, email]
    );
    console.log(queryResult.rows);
  }
  pool.end();
}

async function insertProjects() {
  for (let i = 1; i <= 1; i++) {
    let name = "project" + i;
    let color = "#000000";
    let userId = Math.floor(Math.random() * 10) + 1;
    const queryResult = await pool.query(
      "INSERT INTO projects (project_id,name,color,user_id) VALUES ($1,$2,$3,$4) RETURNING *",
      [2, name, color, userId]
    );
    console.log(queryResult.rows);
  }
  pool.end();
}

async function insertTasks() {
  for (let i = 2591588; i <= 10_000_000; i++) {
    let content = "task" + i;
    let description = "Task description";
    let due_date = "12-25-2024";
    let projectId = Math.floor(Math.random() * 1_000_000) + 1;
    const queryResult = await pool.query(
      "INSERT INTO tasks (content,description,due_date,project_id) VALUES ($1,$2,$3,$4) RETURNING *",
      [content, description, due_date, projectId]
    );
    console.log(queryResult.rows);
  }
  pool.end();
}

// insertProjects();
insertTasks();
