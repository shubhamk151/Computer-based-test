import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";

const ExamQuestion = sequelize.define(
  "ExamQuestion",
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    examId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "exams",
        key: "id",
      },
    },
    questionId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      references: {
        model: "questions",
        key: "id",
      },
    },
    displayOrder: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    tableName: "exam_questions",
    timestamps: true,
    underscored: true,
  },
);

export default ExamQuestion;
