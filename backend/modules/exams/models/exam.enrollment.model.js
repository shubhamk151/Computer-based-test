import { DataTypes } from "sequelize";
import sequelize from "../../../config/db.js";

const ExamEnrollment = sequelize.define(
  "ExamEnrollment",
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
    enrolled_by: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    tableName: "exam_enrollments",
    timestamps: true,
    underscored: true,
    indexes: [{ unique: true, fields: ["user_id", "exam_id"] }],
  },
);

export default ExamEnrollment;
