import api from "../../../api/axios";

// Get all questions with pagination and filtering
export const getAllQuestions = async (
  page = 1,
  limit = 10,
  difficulty = "",
  type = "",
  search = "",
) => {
  const params = {
    page,
    limit,
  };

  if (difficulty && difficulty.trim()) {
    params.difficulty_level = difficulty;
  }
  if (type && type.trim()) {
    params.type = type;
  }
  if (search && search.trim()) {
    params.search = search;
  }

  const response = await api.get("/questions", { params });
  return response.data;
};

// Get a single question by ID
export const getQuestionById = async (id) => {
  const response = await api.get(`/questions/${id}`);
  return response.data;
};

// Create a new question
export const createQuestion = async (questionData) => {
  const response = await api.post("/questions", questionData);
  return response.data;
};

// Update a question
export const updateQuestion = async (id, questionData) => {
  const response = await api.put(`/questions/${id}`, questionData);
  return response.data;
};

// Delete a question
export const deleteQuestion = async (id) => {
  const response = await api.delete(`/questions/${id}`);
  return response.data;
};

// Get questions by topic
export const getQuestionsByTopic = async (topicId) => {
  const response = await api.get(`/topics/${topicId}/questions`);
  return response.data;
};

// Add options to a question
export const addQuestionOptions = async (questionId, options) => {
  const response = await api.post(`/questions/${questionId}/options`, {
    options,
  });
  return response.data;
};

// Update question option
export const updateQuestionOption = async (
  questionId,
  optionId,
  optionData,
) => {
  const response = await api.put(
    `/questions/${questionId}/options/${optionId}`,
    optionData,
  );
  return response.data;
};

// Delete question option
export const deleteQuestionOption = async (questionId, optionId) => {
  const response = await api.delete(
    `/questions/${questionId}/options/${optionId}`,
  );
  return response.data;
};
