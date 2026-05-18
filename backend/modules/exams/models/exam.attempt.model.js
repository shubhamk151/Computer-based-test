import { DataTypes } from "sequelize";
import sequelize from "../../../config/db.js";

const ExamAttempt = sequelize.define(
  "ExamAttempt",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    exam_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    attempt_number: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
    started_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    submitted_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    time_taken_sec: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM(
        "in_progress",
        "submitted",
        "timed_out",
        "abandoned",
      ),
      defaultValue: "in_progress",
    },
    ip_address: {
      type: DataTypes.STRING(45),
      allowNull: true,
    },
  },
  {
    tableName: "exam_attempts",
    timestamps: false,
  },
);

export default ExamAttempt;
