/**
 * Exams Module
 * Exports models, controllers, services, repositories, and routes
 */

// ─── Import Models ────────────────────────────────
export {
  Exam,
  ExamQuestion,
  Category,
  ExamEnrollment,
  ExamAttempt,
  ExamResult,
} from "./models/index.js";

// ─── Import Controllers ───────────────────────────
export {
  createExam,
  updateExam,
  getExamById,
  deleteExam,
  getAllExams,
  addQuestionsToExam,
  removeQuestionFromExam,
  setExamQuestions,
} from "./controllers/index.js";

// ─── Import Services ──────────────────────────────
export { default as examService } from "./services/index.js";

// ─── Import Repositories ──────────────────────────
export { default as examRepository } from "./repositories/index.js";

// ─── Import Routes ────────────────────────────────
export { default as examRouter } from "./routes/index.js";
