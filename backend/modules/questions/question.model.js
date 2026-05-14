import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";
import QuestionOption from "./question.option.model.js";

const Question = sequelize.define(
  "Question",
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    topicId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM("single_correct", "multiple_correct", "true_false"),
      defaultValue: "single_correct",
    },
    difficultyLevel: {
      type: DataTypes.ENUM("easy", "medium", "hard"),
      defaultValue: "medium",
    },
    marks: {
      type: DataTypes.FLOAT,
      defaultValue: 1,
    },
    negativeMarks: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    explanation: {
      type: DataTypes.TEXT,
    },
    status: {
      type: DataTypes.ENUM("draft", "published", "archived"),
      defaultValue: "draft",
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    createdBy: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
    },
  },
  {
    tableName: "questions",
    timestamps: true,
    paranoid: true,
    underscored: true,
  },
);

// Set up association with QuestionOption
Question.hasMany(QuestionOption, {
  foreignKey: "questionId",
  as: "options",
  onDelete: "CASCADE",
});

export default Question;
