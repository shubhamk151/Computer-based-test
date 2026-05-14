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

const getQuestionsByTopicId = async (topicId, filters = {}) => {
  const page = parseInt(filters.page) || 1;
  const limit = parseInt(filters.limit) || 10;
  const difficultyLevel = filters.difficultyLevel || "";
  const type = filters.type || "";
  const status = filters.status || "";

  return await questionRepository.getQuestionsByTopicId(topicId, {
    page,
    limit,
    difficultyLevel,
    type,
    status,
  });
};

const getAllQuestions = async (filters = {}) => {
  const page = parseInt(filters.page) || 1;
  const limit = parseInt(filters.limit) || 10;
  const search = filters.search || "";
  const difficultyLevel = filters.difficultyLevel || "";
  const topicId = filters.topicId || "";
  const type = filters.type || "";
  const status = filters.status || "";

  return await questionRepository.getAllQuestions({
    page,
    limit,
    search,
    difficultyLevel,
    topicId,
    type,
    status,
  });
};

const bulkCreateQuestions = async (data) => {
  return await questionRepository.bulkCreateQuestions(data.questions);
};

export default {
  createQuestion,
  updateQuestion,
  deleteQuestion,
  getQuestionById,
  getQuestionsByTopicId,
  getAllQuestions,
  bulkCreateQuestions,
};
