import express from "express";
import protect from "../../../middlewares/auth.middleware.js";
import validate from "../../../middlewares/validate.middleware.js";
import authorizeRoles from "../../../middlewares/role.middleware.js";

import {
  createExam,
  updateExam,
  getExamById,
  deleteExam,
  getAllExams,
} from "../controllers/index.js";

import {
  createExamValidation,
  updateExamValidation,
  deleteExamValidation,
  getExamValidation,
  getAllExamValidation,
} from "../validations/index.js";

import examQuestionsRouter from "../../questions/exam-questions.route.js";
import enrollmentRouter from "./enrollment.route.js";

const router = express.Router();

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

// Nested routes for exam questions
router.use("/:examId/questions", examQuestionsRouter);

// Nested routes for exam enrollments
router.use("/:examId/enrollments", enrollmentRouter);

export default router;
