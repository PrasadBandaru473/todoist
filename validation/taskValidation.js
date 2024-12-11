const yup = require("yup");

const createTaskSchema = yup.object({
  task_id: yup.number(),
  content: yup.string().required(),
  description: yup.string().required(),
  due_date: yup
    .string()
    .required()
    .matches(
      /^(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])-\d{4}$/,
      "Invalid date format"
    )
    .test("is-valid-date", (value) => {
      const [month, day, year] = value.split("-");
      const date = new Date(`${year}-${month}-${day}`);
      return (
        date.getMonth() + 1 === parseInt(month) &&
        date.getDate() === parseInt(day) &&
        date.getFullYear() === parseInt(year)
      );
    })
    .test("is-future-date", (value) => {
      const [month, day, year] = value.split("-");
      const dueDate = new Date(`${year}-${month}-${day}`);
      return dueDate > new Date();
    }),
  is_completed: yup.boolean().default(false),
});

const updateTaskSchema = yup.object({
  task_id: yup.number(),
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

module.exports = { createTaskSchema, updateTaskSchema };
