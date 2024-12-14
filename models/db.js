const { Pool } = require("pg");
require("dotenv").config();
const isProduction = process.env.NODE_ENV === "production";
const encodedPassword = encodeURIComponent(process.env.DB_PASSWORD);
const connectionString = `postgresql://${process.env.DB_USER}:${encodedPassword}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`;
const pool = new Pool({
  connectionString: isProduction ? process.env.DATABASE_URL : connectionString,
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
