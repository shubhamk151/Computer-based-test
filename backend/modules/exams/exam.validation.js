import Joi from "joi";

export const createExamValidation = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().optional().allow(null),
  subject: Joi.string().required(),
  duration: Joi.number().integer().min(0).required(),
  totalMarks: Joi.number().integer().min(0).required(),
  passingMarks: Joi.number().integer().min(0).required(),
  status: Joi.string()
    .valid("draft", "published", "completed")
    .default("draft"),
  isActive: Joi.boolean().default(true),
  isDeleted: Joi.boolean().default(false),
});

export const updateExamValidation = Joi.object({
  title: Joi.string().optional(),
  description: Joi.string().optional().allow(null),
  subject: Joi.string().optional(),
  duration: Joi.number().integer().min(0).optional(),
  totalMarks: Joi.number().integer().min(0).optional(),
  passingMarks: Joi.number().integer().min(0).optional(),
  status: Joi.string()
    .valid("draft", "published", "completed")
    .default("draft"),
  isActive: Joi.boolean().optional(),
  isDeleted: Joi.boolean().optional(),
});

export const getAllExamValidation = Joi.object({
  page: Joi.number().min(1).default(1),

  limit: Joi.number().min(1).max(100).default(10),

  search: Joi.string().allow("", null),

  status: Joi.string().valid("draft", "published", "completed"),

  sortBy: Joi.string()
    .valid("title", "createdAt", "duration")
    .default("createdAt"),

  sortOrder: Joi.string().valid("ASC", "DESC").default("DESC"),
});

export const getExamValidation = Joi.object({
  id: Joi.number().integer().required(),
});

export const deleteExamValidation = Joi.object({
  id: Joi.number().integer().required(),
});

export const addQuestionsValidation = Joi.object({
  questionIds: Joi.array().items(Joi.number().integer()).min(1).required(),
});

export const removeQuestionValidation = Joi.object({
  questionId: Joi.number().integer().required(),
});
