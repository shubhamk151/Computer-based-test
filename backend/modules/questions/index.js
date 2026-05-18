import Question from "./question.model.js";
import QuestionOption from "./question.option.model.js";
import UserAnswer from "./user.answer.model.js";

/**
 * Questions Module Index
 * Exports all question-related models and their internal relationships
 */

// ─── Question Model Relationships ──────────────────
Question.hasMany(QuestionOption, {
  foreignKey: "question_id",
  onDelete: "CASCADE",
  as: "options",
});
QuestionOption.belongsTo(Question, {
  foreignKey: "question_id",
  as: "question",
});

Question.hasMany(UserAnswer, { foreignKey: "question_id" });
UserAnswer.belongsTo(Question, { foreignKey: "question_id" });

// ─── QuestionOption Relationships ─────────────────
QuestionOption.hasMany(UserAnswer, { foreignKey: "option_id" });
UserAnswer.belongsTo(QuestionOption, { foreignKey: "option_id" });

export { Question, QuestionOption, UserAnswer };
