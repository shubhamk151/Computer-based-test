import express from "express";
const router = express.Router();
import protect from "../../middlewares/auth.middleware.js";
import validate from "../../middlewares/validate.middleware.js";
import authorizeRoles from "../../middlewares/role.middleware.js";

import {
  createQuestion,
  updateQuestion,
  getQuestionById,
  deleteQuestion,
  getQuestionsByTopicId,
  getAllQuestions,
  bulkCreateQuestions,
} from "./question.controller.js";

import {
  createQuestionValidation,
  updateQuestionValidation,
  deleteQuestionValidation,
  getQuestionValidation,
  getAllQuestionsValidation,
  bulkCreateQuestionsValidation,
} from "./question.validation.js";

// Create a new question
router.post(
  "/",
  validate(createQuestionValidation),
  protect,
  authorizeRoles("super admin", "admin"),
  createQuestion,
);

// Bulk create questions
router.post(
  "/bulk/import",
  validate(bulkCreateQuestionsValidation),
  protect,
  authorizeRoles("super admin", "admin"),
  bulkCreateQuestions,
);

// Update a question
router.put(
  "/:id",
  validate(updateQuestionValidation),
  protect,
  authorizeRoles("super admin", "admin"),
  updateQuestion,
);

// Get question by ID
router.get(
  "/:id",
  validate(getQuestionValidation, "params"),
  protect,
  getQuestionById,
);

// Delete question
router.delete(
  "/:id",
  validate(deleteQuestionValidation, "params"),
  protect,
  authorizeRoles("super admin", "admin"),
  deleteQuestion,
);

// Get questions by topic ID
router.get(
  "/topic/:topicId",
  validate(getAllQuestionsValidation, "query"),
  protect,
  getQuestionsByTopicId,
);

// Get all questions with filters
router.get(
  "/",
  validate(getAllQuestionsValidation, "query"),
  protect,
  getAllQuestions,
);

export default router;
