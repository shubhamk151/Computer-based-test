/**
 * Central Models Index
 * Imports models from all modules and defines cross-module relationships
 * Each module handles its own internal relationships in their respective index.js
 */

import sequelize from "../config/db.js";

// ─── Import Module Models ──────────────────────────
import { User } from "../modules/users/index.js";
import {
  Exam,
  ExamQuestion,
  Category,
  ExamEnrollment,
  ExamAttempt,
  ExamResult,
} from "../modules/exams/index.js";
import {
  Question,
  QuestionOption,
  UserAnswer,
} from "../modules/questions/index.js";
import { Notification } from "../common/models/index.js";

// ─── Cross-Module Relationships ────────────────────

// User relationships
User.hasMany(Category, { foreignKey: "created_by", as: "categoriesCreated" });
User.hasMany(Exam, { foreignKey: "created_by", as: "examsCreated" });
User.hasMany(ExamEnrollment, { foreignKey: "user_id", as: "enrollments" });
User.hasMany(ExamAttempt, { foreignKey: "user_id", as: "attempts" });
User.hasMany(ExamResult, { foreignKey: "user_id", as: "results" });
User.hasMany(Notification, { foreignKey: "user_id", as: "notifications" });

// Category creator relationship
Category.belongsTo(User, { foreignKey: "created_by", as: "creator" });

// Exam creator relationship
Exam.belongsTo(User, { foreignKey: "created_by", as: "creator" });

// Exam and Question relationship
Exam.hasMany(Question, {
  foreignKey: "exam_id",
  onDelete: "CASCADE",
  as: "questions",
});
Question.belongsTo(Exam, { foreignKey: "exam_id" });

// ExamEnrollment relationships with User
ExamEnrollment.belongsTo(User, { foreignKey: "user_id", as: "student" });
ExamEnrollment.belongsTo(User, { foreignKey: "enrolled_by", as: "enrolledBy" });

// ExamAttempt and UserAnswer relationship
ExamAttempt.hasMany(UserAnswer, {
  foreignKey: "attempt_id",
  onDelete: "CASCADE",
  as: "answers",
});
UserAnswer.belongsTo(ExamAttempt, { foreignKey: "attempt_id", as: "attempt" });

// ExamResult relationships
ExamResult.belongsTo(User, { foreignKey: "user_id", as: "student" });

// Notification relationships
Notification.belongsTo(User, { foreignKey: "user_id", as: "user" });

// ─── Sync Database ─────────────────────────────────
const syncDatabase = async () => {
  await sequelize.sync({ alter: true }); // use force:true to reset DB
  console.log("✅ All models synced successfully");
};

// ─── Exports ────────────────────────────────────────
export {
  sequelize,
  syncDatabase,
  // Users Module
  User,
  // Exams Module
  Exam,
  ExamQuestion,
  Category,
  ExamEnrollment,
  ExamAttempt,
  ExamResult,
  // Questions Module
  Question,
  QuestionOption,
  UserAnswer,
  // Common Models
  Notification,
};
