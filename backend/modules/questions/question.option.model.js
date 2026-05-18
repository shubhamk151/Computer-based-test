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
    question_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      references: {
        model: "questions",
        key: "id",
      },
    },
    option_text: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    image_url: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    isCorrect: {
      type: DataTypes.BOOLEAN,
      field: "is_correct",
      defaultValue: false,
    },
    order_index: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    tableName: "question_options",
    timestamps: false,
    paranoid: true,
    deletedAt: "deleted_at",
  },
);

export default QuestionOption;
