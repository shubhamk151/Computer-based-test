import enrollmentRepository from "../repositories/enrollment.repository.js";
import ApiError from "../../../utils/ApiError.js";

// Create enrollment
const createEnrollment = async (enrollmentData) => {
  return await enrollmentRepository.createEnrollment(enrollmentData);
};

// Get enrollment by ID
const getEnrollmentById = async (id) => {
  const enrollment = await enrollmentRepository.getEnrollmentById(id);
  if (!enrollment) {
    throw new ApiError(404, "Enrollment not found");
  }
  return enrollment;
};

// Get all enrollments for an exam
const getEnrollmentsByExamId = async (examId, filters = {}) => {
  return await enrollmentRepository.getEnrollmentsByExamId(examId, filters);
};

// Get all enrollments for a user
const getEnrollmentsByUserId = async (userId, filters = {}) => {
  return await enrollmentRepository.getEnrollmentsByUserId(userId, filters);
};

// Check if user is enrolled
const checkEnrollment = async (userId, examId) => {
  return await enrollmentRepository.checkEnrollment(userId, examId);
};

// Get all enrollments
const getAllEnrollments = async (filters = {}) => {
  return await enrollmentRepository.getAllEnrollments(filters);
};

// Delete enrollment
const deleteEnrollment = async (id) => {
  return await enrollmentRepository.deleteEnrollment(id);
};

// Delete enrollment by user and exam
const deleteEnrollmentByUserExam = async (userId, examId) => {
  return await enrollmentRepository.deleteEnrollmentByUserExam(userId, examId);
};

// Bulk enroll users
const bulkEnrollUsers = async (examId, userIds, enrolledBy) => {
  if (!Array.isArray(userIds) || userIds.length === 0) {
    throw new ApiError(400, "At least one user must be provided");
  }

  return await enrollmentRepository.bulkEnrollUsers(
    examId,
    userIds,
    enrolledBy,
  );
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
