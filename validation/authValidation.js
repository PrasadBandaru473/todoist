const yup = require("yup");

const registerSchema = yup.object().shape({
  email: yup
    .string()
    .email("Please provide a valid email")
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters long")
    .required("Password is required"),
  name: yup.string().required("Username is required"),
});

const loginSchema = yup.object().shape({
  email: yup
    .string()
    .email("Please provide a valid email")
    .required("Email is required"),
  password: yup.string().required("Password is required"),
});

module.exports = { registerSchema, loginSchema };
