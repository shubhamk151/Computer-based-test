import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";

const QuestionOption = sequelize.define(
  "QuestionOption",
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    questionId: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      references: {
        model: "questions",
        key: "id",
      },
    },
    optionText: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    optionImage: {
      type: DataTypes.STRING,
      allowNull: true,
      comment: "URL to option image if applicable",
    },
    isCorrect: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    displayOrder: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    tableName: "question_options",
    timestamps: true,
    paranoid: true,
    underscored: true,
  },
);

export default QuestionOption;
