import Exam from "./exam.model.js";
import ExamQuestion from "./exam.question.model.js";
import Category from "./category.model.js";
import ExamEnrollment from "./exam.enrollment.model.js";
import ExamAttempt from "./exam.attempt.model.js";
import ExamResult from "./exam.result.model.js";
import { Question } from "../../questions/index.js";
import User from "../../users/user.model.js";

/**
 * Exams Models Index
 * Exports all exam-related models and their internal relationships
 */

// ─── Exam Model Relationships ──────────────────────
Exam.belongsTo(Category, { foreignKey: "category_id" });
Category.hasMany(Exam, { foreignKey: "category_id" });

Exam.hasMany(ExamQuestion, { foreignKey: "examId" });
ExamQuestion.belongsTo(Exam, { foreignKey: "examId" });

// One-to-many relationship: Exam has many Questions via exam_id
Exam.hasMany(Question, { foreignKey: "exam_id", as: "questions" });
Question.belongsTo(Exam, { foreignKey: "exam_id", as: "exam" });

Exam.hasMany(ExamEnrollment, { foreignKey: "exam_id" });
ExamEnrollment.belongsTo(Exam, { foreignKey: "exam_id" });

// ExamEnrollment relationships with User
ExamEnrollment.belongsTo(User, { foreignKey: "user_id", as: "User" });
ExamEnrollment.belongsTo(User, { foreignKey: "enrolled_by", as: "EnrolledBy" });
User.hasMany(ExamEnrollment, { foreignKey: "user_id" });

Exam.hasMany(ExamAttempt, { foreignKey: "exam_id" });
ExamAttempt.belongsTo(Exam, { foreignKey: "exam_id" });

Exam.hasMany(ExamResult, { foreignKey: "exam_id" });
ExamResult.belongsTo(Exam, { foreignKey: "exam_id" });

// ─── ExamAttempt Relationships ─────────────────────
ExamAttempt.hasOne(ExamResult, { foreignKey: "attempt_id" });
ExamResult.belongsTo(ExamAttempt, { foreignKey: "attempt_id" });

export {
  Exam,
  ExamQuestion,
  Category,
  ExamEnrollment,
  ExamAttempt,
  ExamResult,
};
