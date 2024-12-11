const { Pool } = require("pg");
require("dotenv").config();
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

const connectToDataBase = async function connectToDatabase() {
  try {
    await pool.connect(); // Try to connect to the database
    console.log("Connected to the database successfully!");
  } catch (error) {
    throw error;
  }
};
module.exports = { pool, connectToDataBase };
