import Joi from "joi";

export const createEnrollmentValidation = Joi.object({
  userId: Joi.number().integer().required(),
  enrolledBy: Joi.number().integer().optional(),
});

export const bulkEnrollValidation = Joi.object({
  userIds: Joi.array().items(Joi.number().integer()).min(1).required(),
});

export const getEnrollmentValidation = Joi.object({
  id: Joi.number().integer().required(),
});

export const deleteEnrollmentValidation = Joi.object({
  id: Joi.number().integer().required(),
});

export const checkEnrollmentValidation = Joi.object({
  examId: Joi.number().integer().required(),
  userId: Joi.number().integer().required(),
});

export const getAllEnrollmentsValidation = Joi.object({
  page: Joi.number().min(1).default(1),
  limit: Joi.number().min(1).max(100).default(10),
  examId: Joi.number().integer().optional(),
  userId: Joi.number().integer().optional(),
  search: Joi.string().allow("", null),
});

export const getEnrollmentsByExamValidation = Joi.object({
  page: Joi.number().min(1).default(1),
  limit: Joi.number().min(1).max(100).default(10),
  search: Joi.string().allow("", null),
});

export const getEnrollmentsByUserValidation = Joi.object({
  page: Joi.number().min(1).default(1),
  limit: Joi.number().min(1).max(100).default(10),
});
