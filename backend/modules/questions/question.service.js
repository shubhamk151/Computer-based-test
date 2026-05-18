import questionRepository from "./question.repository.js";

const createQuestion = async (questionData) => {
  return await questionRepository.createQuestion(questionData);
};

const updateQuestion = async (questionId, questionData) => {
  return await questionRepository.updateQuestion(questionId, questionData);
};

const deleteQuestion = async (questionId) => {
  return await questionRepository.deleteQuestion(questionId);
};

const getQuestionById = async (questionId) => {
  return await questionRepository.getQuestionById(questionId);
};

const getQuestionsByExamId = async (examId, filters = {}) => {
  const page = parseInt(filters.page) || 1;
  const limit = parseInt(filters.limit) || 10;
  const search = filters.search || "";
  const difficultyLevel = filters.difficultyLevel || "";
  const type = filters.type || "";

  return await questionRepository.getQuestionsByExamId(examId, {
    page,
    limit,
    search,
    difficultyLevel,
    type,
  });
};

export default {
  createQuestion,
  updateQuestion,
  deleteQuestion,
  getQuestionById,
  getQuestionsByExamId,
};
