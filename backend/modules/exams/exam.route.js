import express from "express";
import protect from "../../middlewares/auth.middleware.js";
import validate from "../../middlewares/validate.middleware.js";
import authorizeRoles from "../../middlewares/role.middleware.js";
const router = express.Router();

import {
  createExam,
  updateExam,
  getExamById,
  deleteExam,
  getAllExams,
  addQuestionsToExam,
  removeQuestionFromExam,
  setExamQuestions,
} from "./exam.controller.js";

import {
  createExamValidation,
  updateExamValidation,
  deleteExamValidation,
  getExamValidation,
  getAllExamValidation,
  addQuestionsValidation,
  removeQuestionValidation,
} from "./exam.validation.js";

// Create a new exam
router.post(
  "/",
  validate(createExamValidation),
  protect,
  authorizeRoles("super admin", "admin"),
  createExam,
);

router.put(
  "/:id",
  validate(updateExamValidation),
  protect,
  authorizeRoles("super admin", "admin"),
  updateExam,
);

router.get(
  "/:id",
  validate(getExamValidation, "params"),
  protect,
  authorizeRoles("super admin", "admin"),
  getExamById,
);

router.delete(
  "/:id",
  validate(deleteExamValidation, "params"),
  protect,
  authorizeRoles("super admin", "admin"),
  deleteExam,
);

router.get(
  "/",
  validate(getAllExamValidation, "query"),
  protect,
  authorizeRoles("super admin", "admin"),
  getAllExams,
);

// Add questions to exam
router.post(
  "/:id/questions",
  validate(addQuestionsValidation),
  protect,
  authorizeRoles("super admin", "admin"),
  addQuestionsToExam,
);

// Set exam questions (replace all)
router.put(
  "/:id/questions",
  validate(addQuestionsValidation),
  protect,
  authorizeRoles("super admin", "admin"),
  setExamQuestions,
);

// Remove question from exam
router.delete(
  "/:id/questions/:questionId",
  validate(removeQuestionValidation, "params"),
  protect,
  authorizeRoles("super admin", "admin"),
  removeQuestionFromExam,
);

export default router;
