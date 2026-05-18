import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";

const UserAnswer = sequelize.define(
  "UserAnswer",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    attempt_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    question_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    option_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    answer_text: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    is_marked_review: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    tableName: "user_answers",
    timestamps: true,
    underscored: true,
  },
);

export default UserAnswer;
