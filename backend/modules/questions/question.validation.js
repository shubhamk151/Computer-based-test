import Joi from "joi";

export const createQuestionValidation = Joi.object({
  title: Joi.string().min(5).max(2000).required(),
  type: Joi.string()
    .valid("single_correct", "multiple_correct", "true_false")
    .default("single_correct"),
  difficultyLevel: Joi.string()
    .valid("easy", "medium", "hard")
    .default("medium"),
  marks: Joi.number().min(0).default(1),
  negativeMarks: Joi.number().min(0).default(0),
  explanation: Joi.string().max(5000).allow(null, "").optional(),
  options: Joi.array()
    .items(
      Joi.object({
        text: Joi.string().min(1).max(1000).required(),
        isCorrect: Joi.boolean().optional(),
        image_url: Joi.string().allow(null, "").optional(),
      }),
    )
    .min(2)
    .required(),
});

export const updateQuestionValidation = Joi.object({
  title: Joi.string().min(5).max(2000).optional(),
  topicId: Joi.number().integer().optional(),
  type: Joi.string()
    .valid("single_correct", "multiple_correct", "true_false")
    .optional(),
  difficultyLevel: Joi.string().valid("easy", "medium", "hard").optional(),
  marks: Joi.number().min(0).optional(),
  negativeMarks: Joi.number().min(0).optional(),
  explanation: Joi.string().max(5000).allow(null, "").optional(),
  options: Joi.array()
    .items(
      Joi.object({
        text: Joi.string().min(1).max(1000).required(),
        isCorrect: Joi.boolean().optional(),
        image_url: Joi.string().allow(null, "").optional(),
      }),
    )
    .min(1)
    .optional(),
});

export const getQuestionValidation = Joi.object({
  id: Joi.number().integer().required(),
});

export const deleteQuestionValidation = Joi.object({
  id: Joi.number().integer().required(),
});

export const getAllQuestionsValidation = Joi.object({
  page: Joi.number().min(1).default(1),
  limit: Joi.number().min(1).max(100).default(10),
  search: Joi.string().allow("", null),
  difficultyLevel: Joi.string().valid("easy", "medium", "hard"),
  topicId: Joi.number().integer(),
  type: Joi.string().valid("single_correct", "multiple_correct", "true_false"),
});

export const bulkCreateQuestionsValidation = Joi.object({
  questions: Joi.array().items(createQuestionValidation).min(1).required(),
});
