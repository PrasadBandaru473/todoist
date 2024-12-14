const asyncWrapper = require("../middleware/asyncWrapper");
const { createCustomError } = require("../errors/custom-error");
const User = require("../models/UserModel");

const getAllUsers = asyncWrapper(async (_, res) => {
  const users = await User.findAllUsers();
  return res.status(200).json({ status: "Success", data: users });
});

const getSingleUser = asyncWrapper(async (req, res, next) => {
  const { user_id } = req.params;
  const user = await User.findUserById(user_id);
  if (user.length === 0) {
    return next(createCustomError(`User with id ${user_id} not found`, 404));
  }
  res.status(200).json({ status: "Success", data: user });
});

const createUser = asyncWrapper(async (req, res) => {
  const user = await User.createUser(req.body);
  return res.status(200).json({ status: "Success", data: user });
});

const deleteUser = asyncWrapper(async (req, res, next) => {
  const { user_id } = req.body;
  if (!user_id) {
    return next(createCustomError("Id is required", 400));
  }
  const user = await User.delete(user_id);
  if (user.length === 1) {
    return res.status(200).json({ status: "Success", data: user });
  } else {
    return next(createCustomError(`User with id ${user_id} is not found`, 404));
  }
});

const updateUser = asyncWrapper(async (req, res, next) => {
  if (!req.body.user_id) {
    return next(createCustomError("Task id is required", 400));
  }
  const user = await User.update(req.body);
  if (!user) {
    return next(createCustomError("No fields to update", 400));
  }
  if (user.length === 0) {
    return next(
      createCustomError(`Task with id ${req.body.user_id} is not found`, 404)
    );
  }
  return res.status(200).json({ status: "Success", data: user });
});

module.exports = {
  getAllUsers,
  createUser,
  deleteUser,
  updateUser,
  getSingleUser,
};
