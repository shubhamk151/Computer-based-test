import api from "../../../api/axios";

// Get all exams with pagination and filtering
export const getAllExams = async (
  page = 1,
  limit = 10,
  status = "",
  search = "",
) => {
  // Build params object, excluding empty values
  const params = {
    page,
    limit,
  };

  // Only add status and search if they have values
  if (status && status.trim()) {
    params.status = status;
  }
  if (search && search.trim()) {
    params.search = search;
  }

  const response = await api.get("/exams", { params });
  return response.data;
};

// Get a single exam by ID
export const getExamById = async (id) => {
  const response = await api.get(`/exams/${id}`);
  return response.data;
};

// Create a new exam
export const createExam = async (examData) => {
  const response = await api.post("/exams", examData);
  return response.data;
};

// Update an exam
export const updateExam = async (id, examData) => {
  const response = await api.put(`/exams/${id}`, examData);
  return response.data;
};

// Delete an exam
export const deleteExam = async (id) => {
  const response = await api.delete(`/exams/${id}`);
  return response.data;
};

// Add questions to exam
export const addQuestionsToExam = async (id, questionIds) => {
  const response = await api.post(`/exams/${id}/questions`, { questionIds });
  return response.data;
};

// Set exam questions (replace all)
export const setExamQuestions = async (id, questionIds) => {
  const response = await api.put(`/exams/${id}/questions`, { questionIds });
  return response.data;
};

// Remove question from exam
export const removeQuestionFromExam = async (id, questionId) => {
  const response = await api.delete(`/exams/${id}/questions/${questionId}`);
  return response.data;
};

// Update a question in exam
export const updateExamQuestion = async (examId, questionId, questionData) => {
  const response = await api.put(
    `/exams/${examId}/questions/${questionId}`,
    questionData,
  );
  return response.data;
};

// Delete a question from exam
export const deleteExamQuestion = async (examId, questionId) => {
  const response = await api.delete(`/exams/${examId}/questions/${questionId}`);
  return response.data;
};

// Create a new question in exam
export const createExamQuestion = async (examId, questionData) => {
  const response = await api.post(
    `/exams/${examId}/questions/create`,
    questionData,
  );
  return response.data;
};
