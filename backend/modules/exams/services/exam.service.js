import examRepository from "../repositories/exam.repository.js";

const createExam = async (examData) => {
  return await examRepository.createExam(examData);
};

const updateExam = async (examId, examData) => {
  return await examRepository.updateExam(examId, examData);
};

const deleteExam = async (examId) => {
  return await examRepository.deleteExam(examId);
};

const getExamById = async (examId) => {
  return await examRepository.getExamById(examId);
};

const getAllExams = async (filters = {}) => {
  const page = parseInt(filters.page) || 1;
  const limit = parseInt(filters.limit) || 10;
  const search = filters.search || "";
  const status = filters.status || "";
  const sortBy = filters.sortBy || "createdAt";
  const sortOrder = filters.sortOrder || "DESC";

  return await examRepository.getAllExams({
    page,
    limit,
    search,
    status,
    sortBy,
    sortOrder,
  });
};

const addQuestionToExam = async (examId, questionIds) => {
  return await examRepository.addQuestionToExam(examId, questionIds);
};

const removeQuestionFromExam = async (examId, questionId) => {
  return await examRepository.removeQuestionFromExam(examId, questionId);
};

const setExamQuestions = async (examId, questionIds) => {
  return await examRepository.setExamQuestions(examId, questionIds);
};

export default {
  createExam,
  updateExam,
  deleteExam,
  getExamById,
  getAllExams,
  addQuestionToExam,
  removeQuestionFromExam,
  setExamQuestions,
};
