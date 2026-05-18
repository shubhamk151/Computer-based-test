import express from "express";
import protect from "../../../middlewares/auth.middleware.js";
import validate from "../../../middlewares/validate.middleware.js";
import authorizeRoles from "../../../middlewares/role.middleware.js";

import * as enrollmentController from "../controllers/enrollment.controller.js";

import {
  createEnrollmentValidation,
  bulkEnrollValidation,
  getEnrollmentValidation,
  deleteEnrollmentValidation,
  getAllEnrollmentsValidation,
  getEnrollmentsByExamValidation,
  getEnrollmentsByUserValidation,
} from "../validations/enrollment.validation.js";

const router = express.Router({ mergeParams: true });

// Bulk enroll users (POST /exams/:examId/enrollments/bulk)
router.post(
  "/bulk",
  validate(bulkEnrollValidation),
  protect,
  authorizeRoles("super admin", "admin"),
  enrollmentController.bulkEnrollUsers,
);

// Check enrollment (GET /exams/:examId/enrollments/check)
router.get(
  "/check",
  validate(getAllEnrollmentsValidation, "query"),
  protect,
  enrollmentController.checkEnrollment,
);

// Create enrollment (POST /exams/:examId/enrollments)
router.post(
  "/",
  validate(createEnrollmentValidation),
  protect,
  authorizeRoles("super admin", "admin"),
  enrollmentController.createEnrollment,
);

// Unenroll user from exam (DELETE /exams/:examId/enrollments/user/:userId)
router.delete(
  "/user/:userId",
  protect,
  authorizeRoles("super admin", "admin"),
  enrollmentController.deleteEnrollmentByUserExam,
);

// Get all enrollments for exam (GET /exams/:examId/enrollments)
router.get(
  "/",
  validate(getEnrollmentsByExamValidation, "query"),
  protect,
  authorizeRoles("super admin", "admin"),
  enrollmentController.getEnrollmentsByExamId,
);

// Get enrollment by ID (GET /exams/:examId/enrollments/:id)
router.get(
  "/:id",
  validate(getEnrollmentValidation, "params"),
  protect,
  authorizeRoles("super admin", "admin"),
  enrollmentController.getEnrollmentById,
);

// Delete enrollment (DELETE /exams/:examId/enrollments/:id)
router.delete(
  "/:id",
  validate(deleteEnrollmentValidation, "params"),
  protect,
  authorizeRoles("super admin", "admin"),
  enrollmentController.deleteEnrollment,
);

export default router;
