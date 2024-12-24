const { Pool } = require("pg");
require("dotenv").config();
console.log(process.env.DATABASE_URL);
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const connectToDataBase = async function connectToDatabase() {
  try {
    await pool.connect();
    console.log("Connected to the database successfully!");
  } catch (error) {
    throw error;
  }
};
module.exports = { pool, connectToDataBase };
