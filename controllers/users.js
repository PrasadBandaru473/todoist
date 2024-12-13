const { pool } = require("../models/db");
const asyncWrapper = require("../middleware/asyncWrapper");
const { createCustomError } = require("../errors/custom-error");

const getAllUsers = asyncWrapper(async (_, res) => {
  const queryResult = await pool.query("SELECT * FROM users");
  const users = queryResult.rows;
  return res.status(200).json({ status: "Success", data: users });
});

const getSingleUser = asyncWrapper(async (req, res, next) => {
  const { user_id } = req.params;
  if (!user_id) {
    return next(createCustomError("Id is required", 400));
  }
  const queryResult = await pool.query(
    "SELECT * FROM users WHERE user_id = $1",
    [Number(user_id)]
  );
  if (queryResult.rowCount === 0) {
    return next(createCustomError(`User with id ${user_id} not found`, 404));
  }
  res.status(200).json({ status: "Success", data: queryResult.rows });
});

const createUser = asyncWrapper(async (req, res, next) => {
  const { name, email } = req.body;
  const queryResult = await pool.query(
    "INSERT INTO users (name,email) VALUES ($1,$2) RETURNING *",
    [name, email]
  );
  const users = queryResult.rows;
  return res.status(200).json({ status: "Success", data: users });
});

const deleteUser = asyncWrapper(async (req, res, next) => {
  const { user_id } = req.body;
  if (!user_id) {
    return next(createCustomError("Id is required", 400));
  }
  const queryResult = await pool.query(
    "DELETE FROM users WHERE user_id = $1 RETURNING *",
    [Number(user_id)]
  );
  if (queryResult.rowCount === 1) {
    return res.status(200).json({ status: "Success", data: queryResult.rows });
  } else {
    return next(createCustomError(`User with id ${user_id} is not found`, 404));
  }
});

const updateUser = asyncWrapper(async (req, res, next) => {
  const { user_id, name, email } = req.body;
  const setColumns = [];
  const queryParams = [];
  let index = 1;
  if (name) {
    setColumns.push(`name = $${index}`);
    queryParams.push(name);
    index++;
  }

  if (email) {
    setColumns.push(`email = $${index}`);
    queryParams.push();
    index++;
  }
  queryParams.push(user_id);

  if (setColumns.length === 0) {
    return next(createCustomError("No fields to update", 400));
  }

  const queryText = `
      UPDATE users
      SET ${setColumns.join(", ")}
      WHERE user_id = $${index}
      RETURNING *;
    `;

  const queryResult = await pool.query(queryText, queryParams);
  if (queryResult.rowCount === 0) {
    return next(createCustomError(`User with id ${user_id} is not found`, 404));
  }

  if (queryResult.rowCount === 0) {
    return next(createCustomError(`User with id ${user_id} is not found`, 404));
  } else {
    return res.status(200).json({ status: "Success", data: queryResult.rows });
  }
});

module.exports = {
  getAllUsers,
  createUser,
  deleteUser,
  updateUser,
  getSingleUser,
};
