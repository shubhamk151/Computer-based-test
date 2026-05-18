import api from "../../../api/axios";

export const getEnrollmentsByExamId = async (
  examId,
  page = 1,
  limit = 10,
  search = "",
) => {
  const params = { page, limit };
  if (search) params.search = search;

  const response = await api.get(`/exams/${examId}/enrollments`, { params });
  return response.data;
};

export const enrollUser = async (examId, userId, enrolledBy) => {
  const response = await api.post(`/exams/${examId}/enrollments`, {
    userId,
    enrolledBy,
  });
  return response.data;
};

export const bulkEnrollUsers = async (examId, userIds) => {
  const response = await api.post(`/exams/${examId}/enrollments/bulk`, {
    userIds,
  });
  return response.data;
};

export const unenrollUser = async (examId, userId) => {
  const response = await api.delete(
    `/exams/${examId}/enrollments/user/${userId}`,
  );
  return response.data;
};

export const checkEnrollment = async (examId, userId) => {
  const response = await api.get(`/exams/${examId}/enrollments/check`, {
    params: { userId },
  });
  return response.data;
};
