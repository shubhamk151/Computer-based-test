import ExamEnrollment from "../models/exam.enrollment.model.js";
import { Op } from "sequelize";
import ApiError from "../../../utils/ApiError.js";
import User from "../../users/user.model.js";

// Create enrollment
const createEnrollment = async (enrollmentData) => {
  try {
    const enrollment = await ExamEnrollment.create(enrollmentData);
    // Reload to include associations
    return await enrollment.reload({
      include: [
        {
          model: User,
          as: "User",
          attributes: ["id", "fullName", "email", "role"],
        },
        {
          model: User,
          as: "EnrolledBy",
          attributes: ["id", "fullName", "email"],
        },
      ],
    });
  } catch (error) {
    if (error.name === "SequelizeUniqueConstraintError") {
      throw new ApiError(400, "User is already enrolled in this exam");
    }
    throw error;
  }
};

// Get enrollment by ID
const getEnrollmentById = async (id) => {
  return await ExamEnrollment.findByPk(id, {
    include: [
      {
        model: User,
        as: "User",
        attributes: ["id", "fullName", "email", "role"],
      },
      {
        model: User,
        as: "EnrolledBy",
        attributes: ["id", "fullName", "email"],
      },
    ],
  });
};

// Get all enrollments for an exam
const getEnrollmentsByExamId = async (examId, filters = {}) => {
  const { offset = 0, limit = 10, search = "" } = filters;
  const where = { exam_id: examId };

  if (search) {
    // This would search in user details if we have associations
    // For now, just basic filtering
  }

  return await ExamEnrollment.findAndCountAll({
    where,
    offset,
    limit,
    order: [["created_at", "DESC"]],
    include: [
      {
        model: User,
        as: "User",
        attributes: ["id", "fullName", "email", "role"],
      },
      {
        model: User,
        as: "EnrolledBy",
        attributes: ["id", "fullName", "email"],
      },
    ],
  });
};

// Get all enrollments for a user
const getEnrollmentsByUserId = async (userId, filters = {}) => {
  const { offset = 0, limit = 10 } = filters;
  const where = { user_id: userId };

  return await ExamEnrollment.findAndCountAll({
    where,
    offset,
    limit,
    order: [["created_at", "DESC"]],
    include: [
      {
        model: User,
        as: "User",
        attributes: ["id", "fullName", "email", "role"],
      },
      {
        model: User,
        as: "EnrolledBy",
        attributes: ["id", "fullName", "email"],
      },
    ],
  });
};

// Check if user is enrolled in exam
const checkEnrollment = async (userId, examId) => {
  return await ExamEnrollment.findOne({
    where: { user_id: userId, exam_id: examId },
  });
};

// Get enrollment with count
const getAllEnrollments = async (filters = {}) => {
  const { offset = 0, limit = 10, examId = "", userId = "" } = filters;
  const where = {};

  if (examId) {
    where.exam_id = examId;
  }

  if (userId) {
    where.user_id = userId;
  }

  return await ExamEnrollment.findAndCountAll({
    where,
    offset,
    limit,
    order: [["created_at", "DESC"]],
    include: [
      {
        model: User,
        as: "User",
        attributes: ["id", "fullName", "email", "role"],
      },
      {
        model: User,
        as: "EnrolledBy",
        attributes: ["id", "fullName", "email"],
      },
    ],
  });
};

// Delete enrollment
const deleteEnrollment = async (id) => {
  const enrollment = await ExamEnrollment.findByPk(id);
  if (!enrollment) {
    throw new ApiError(404, "Enrollment not found");
  }
  return await enrollment.destroy();
};

// Delete enrollment by user and exam
const deleteEnrollmentByUserExam = async (userId, examId) => {
  const result = await ExamEnrollment.destroy({
    where: { user_id: userId, exam_id: examId },
  });

  if (result === 0) {
    throw new ApiError(404, "Enrollment not found");
  }

  return result;
};

// Bulk enroll users in exam
const bulkEnrollUsers = async (examId, userIds, enrolledBy) => {
  const enrollments = userIds.map((userId) => ({
    user_id: userId,
    exam_id: examId,
    enrolled_by: enrolledBy,
  }));

  return await ExamEnrollment.bulkCreate(enrollments, {
    ignoreDuplicates: true,
  });
};

export default {
  createEnrollment,
  getEnrollmentById,
  getEnrollmentsByExamId,
  getEnrollmentsByUserId,
  checkEnrollment,
  getAllEnrollments,
  deleteEnrollment,
  deleteEnrollmentByUserExam,
  bulkEnrollUsers,
};
