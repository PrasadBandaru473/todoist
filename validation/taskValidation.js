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

module.exports = {
  createTaskSchema,
  updateTaskSchema,
};
