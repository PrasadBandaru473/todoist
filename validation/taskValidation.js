const yup = require("yup");

const createTaskSchema = yup.object({
  task_id: yup.number(),
  content: yup.string().required(),
  description: yup.string().required(),
  due_date: yup
    .string()
    .required()
    .matches(
      /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/, // Regex to check yyyy-mm-dd format
      "Invalid date format"
    )
    .test("is-valid-date", "Invalid date", (value) => {
      const [year, month, day] = value.split("-");
      const date = new Date(`${year}-${month}-${day}`);
      return (
        date.getMonth() + 1 === parseInt(month) && // month should match
        date.getDate() === parseInt(day) && // day should match
        date.getFullYear() === parseInt(year) // year should match
      );
    })
    .test("is-future-date", "Due date must be in the future", (value) => {
      // Check if the date is in the future
      const [year, month, day] = value.split("-");
      const dueDate = new Date(`${year}-${month}-${day}`);
      return dueDate > new Date();
    }),
  is_completed: yup.boolean().default(false),
});

const updateTaskSchema = yup.object({
  task_id: yup.number().required(),
  content: yup.string().nullable(),
  description: yup.string().nullable(),
  due_date: yup
    .string()
    .nullable()
    .matches(
      /^(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])-\d{4}$/,
      "Invalid date format"
    )
    .test("is-valid-date", (value) => {
      if (!value) return true; // Skip if no value is provided
      const [month, day, year] = value.split("-");
      const date = new Date(`${year}-${month}-${day}`);
      return (
        date.getMonth() + 1 === parseInt(month) &&
        date.getDate() === parseInt(day) &&
        date.getFullYear() === parseInt(year)
      );
    })
    .test("is-future-date", (value) => {
      if (!value) return true; // Skip if no value is provided
      const [month, day, year] = value.split("-");
      const dueDate = new Date(`${year}-${month}-${day}`);
      return dueDate > new Date();
    }),
  is_completed: yup.boolean().nullable().default(false),
});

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

const createCommentSchema = yup
  .object({
    content: yup
      .string()
      .required("Content is required")
      .min(1, "Content must not be empty")
      .max(500, "Content must be at most 500 characters"),
    task_id: yup.number().nullable(),
    project_id: yup.number().nullable(),
  })
  .test(
    "either-task-or-project",
    "Either task_id or project_id must be provided, but not both",
    (obj) => {
      const { task_id, project_id } = obj;
      return (
        (task_id !== undefined && project_id === undefined) ||
        (task_id === undefined && project_id !== undefined)
      );
    }
  );

const updateCommentSchema = yup.object({
  content: yup
    .string()
    .nullable()
    .min(1, "Content must not be empty")
    .max(500, "Content must be at most 500 characters"),
});

module.exports = {
  createTaskSchema,
  updateTaskSchema,
  createProjectSchema,
  updateProjectSchema,
  createUserSchema,
  updateUserSchema,
  createCommentSchema,
  updateCommentSchema,
};
