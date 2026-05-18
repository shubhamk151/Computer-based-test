import express from "express";
const router = express.Router({ mergeParams: true });

import protect from "../../middlewares/auth.middleware.js";
import validate from "../../middlewares/validate.middleware.js";
import authorizeRoles from "../../middlewares/role.middleware.js";

import {
  createQuestionForExam,
  getQuestionsByExamId,
  getExamQuestionById,
  updateExamQuestion,
  deleteExamQuestion,
} from "./exam-questions.controller.js";

import {
  createQuestionValidation,
  updateQuestionValidation,
  deleteQuestionValidation,
  getQuestionValidation,
  getAllQuestionsValidation,
} from "./question.validation.js";

// Create a new question for specific exam
router.post(
  "/",
  validate(createQuestionValidation),
  protect,
  authorizeRoles("super admin", "admin"),
  createQuestionForExam,
);

// Get all questions for a specific exam
router.get(
  "/",
  validate(getAllQuestionsValidation, "query"),
  protect,
  getQuestionsByExamId,
);

// Get question by ID (within specific exam)
router.get(
  "/:id",
  validate(getQuestionValidation, "params"),
  protect,
  getExamQuestionById,
);

// Update question (within specific exam)
router.put(
  "/:id",
  validate(updateQuestionValidation),
  protect,
  authorizeRoles("super admin", "admin"),
  updateExamQuestion,
);

// Delete question (within specific exam)
router.delete(
  "/:id",
  validate(deleteQuestionValidation, "params"),
  protect,
  authorizeRoles("super admin", "admin"),
  deleteExamQuestion,
);

export default router;
