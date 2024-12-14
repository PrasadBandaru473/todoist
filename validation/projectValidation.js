const yup = require("yup");

const createProjectSchema = yup.object({
  name: yup.string().required(),
  color: yup
    .string()
    .matches(/^#[0-9A-Fa-f]{6}$/)
    .required("Color is required"),
  is_favorite: yup.boolean().default(false),
});

const updateProjectSchema = yup.object({
  project_id: yup.number().required(),
  name: yup.string().nullable(),
  color: yup
    .string()
    .matches(/^#[0-9A-Fa-f]{6}$/)
    .nullable(),
  is_favorite: yup.boolean().nullable().default(false),
});

module.exports = { createProjectSchema, updateProjectSchema };
