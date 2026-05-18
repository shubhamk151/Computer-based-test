import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";
import ExamQuestion from "./exam.question.model.js";
import Question from "../questions/question.model.js";

const Exam = sequelize.define(
  "Exam",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    subject: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    totalMarks: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    passingMarks: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    status: {
      type: DataTypes.ENUM("draft", "published", "completed"),
      defaultValue: "draft",
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    isDeleted: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    total_questions: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    allowed_attempts: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
  },
  {
    tableName: "exams",
    timestamps: true,
    underscored: true,
  },
);

// Set up many-to-many association with Question
Exam.belongsToMany(Question, {
  through: ExamQuestion,
  foreignKey: "examId",
  otherKey: "questionId",
  as: "questions",
});

export default Exam;
