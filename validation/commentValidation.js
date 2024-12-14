const yup = require("yup");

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

module.exports = { createCommentSchema, updateCommentSchema };
