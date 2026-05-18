import { DataTypes } from "sequelize";
import sequelize from "../../../config/db.js";

const ExamResult = sequelize.define(
  "ExamResult",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    attempt_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    exam_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    total_marks: {
      type: DataTypes.DECIMAL(8, 2),
      defaultValue: 0,
    },
    obtained_marks: {
      type: DataTypes.DECIMAL(8, 2),
      defaultValue: 0,
    },
    correct_count: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    wrong_count: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    skipped_count: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    percentage: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
    },
    is_passed: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    tableName: "exam_results",
    timestamps: true,
    underscored: true,
  },
);

export default ExamResult;
