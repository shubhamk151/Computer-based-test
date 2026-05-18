import enrollmentService from "../services/enrollment.service.js";
import asyncHandler from "../../../middlewares/asyncHandler.js";
import ApiError from "../../../utils/ApiError.js";

// Create enrollment
export const createEnrollment = asyncHandler(async (req, res) => {
  const { examId } = req.params;
  const { userId, enrolledBy } = req.body;

  const enrollmentData = {
    user_id: userId,
    exam_id: parseInt(examId),
    enrolled_by: enrolledBy || req.user.id,
  };

  const enrollment = await enrollmentService.createEnrollment(enrollmentData);
  res.status(201).json({
    success: true,
    message: "User enrolled successfully",
    enrollment,
  });
});

// Get enrollment by ID
export const getEnrollmentById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const enrollment = await enrollmentService.getEnrollmentById(id);
  res.status(200).json({
    success: true,
    enrollment,
  });
});

// Get all enrollments for exam
export const getEnrollmentsByExamId = asyncHandler(async (req, res) => {
  const { examId } = req.params;
  const { page = 1, limit = 10, search = "" } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);

  const result = await enrollmentService.getEnrollmentsByExamId(examId, {
    offset,
    limit: parseInt(limit),
    search,
  });

  res.status(200).json({
    success: true,
    enrollments: result.rows,
    meta: {
      total: result.count,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(result.count / parseInt(limit)),
    },
  });
});

// Get all enrollments for user
export const getEnrollmentsByUserId = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const { page = 1, limit = 10 } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);

  const result = await enrollmentService.getEnrollmentsByUserId(userId, {
    offset,
    limit: parseInt(limit),
  });

  res.status(200).json({
    success: true,
    enrollments: result.rows,
    meta: {
      total: result.count,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(result.count / parseInt(limit)),
    },
  });
});

// Check enrollment
export const checkEnrollment = asyncHandler(async (req, res) => {
  const { examId } = req.params;
  const { userId } = req.query;

  if (!userId) {
    throw new ApiError(400, "User ID is required");
  }

  const enrollment = await enrollmentService.checkEnrollment(userId, examId);

  res.status(200).json({
    success: true,
    isEnrolled: !!enrollment,
    enrollment,
  });
});

// Get all enrollments with filters
export const getAllEnrollments = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, examId = "", userId = "" } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);

  const result = await enrollmentService.getAllEnrollments({
    offset,
    limit: parseInt(limit),
    examId,
    userId,
  });

  res.status(200).json({
    success: true,
    enrollments: result.rows,
    meta: {
      total: result.count,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(result.count / parseInt(limit)),
    },
  });
});

// Delete enrollment
export const deleteEnrollment = asyncHandler(async (req, res) => {
  const { id } = req.params;

  await enrollmentService.deleteEnrollment(id);

  res.status(200).json({
    success: true,
    message: "Enrollment deleted successfully",
  });
});

// Delete enrollment by user and exam
export const deleteEnrollmentByUserExam = asyncHandler(async (req, res) => {
  const { examId, userId } = req.params;

  await enrollmentService.deleteEnrollmentByUserExam(userId, examId);

  res.status(200).json({
    success: true,
    message: "User unenrolled successfully",
  });
});

// Bulk enroll users
export const bulkEnrollUsers = asyncHandler(async (req, res) => {
  const { examId } = req.params;
  const { userIds } = req.body;

  if (!Array.isArray(userIds) || userIds.length === 0) {
    throw new ApiError(400, "User IDs array is required");
  }

  const enrollments = await enrollmentService.bulkEnrollUsers(
    examId,
    userIds,
    req.user.id,
  );

  res.status(201).json({
    success: true,
    message: `${enrollments.length} users enrolled successfully`,
    enrollments,
  });
});
