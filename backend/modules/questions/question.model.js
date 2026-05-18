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
    exam_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: true,
      references: {
        model: "exams",
        key: "id",
      },
    },
    title: {
      type: DataTypes.TEXT,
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
    image_url: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    order_index: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    tableName: "questions",
    timestamps: true,
    paranoid: true,
    underscored: true,
  },
);

export default Question;
