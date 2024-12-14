const yup = require("yup");

const createUserSchema = yup.object({
  user_id: yup.number(),
  name: yup
    .string()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be at most 50 characters"),
  email: yup
    .string()
    .required("Email is required")
    .email("Must be a valid email"),
});

const updateUserSchema = yup.object({
  user_id: yup.number().required("User ID is required"),
  name: yup
    .string()
    .nullable()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be at most 50 characters"),
  email: yup.string().nullable().email("Must be a valid email"),
});

module.exports = { createUserSchema, updateUserSchema };
