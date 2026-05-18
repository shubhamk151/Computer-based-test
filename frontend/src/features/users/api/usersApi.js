import api from "../../../api/axios";

export const getAllUsers = async (
  page = 1,
  limit = 10,
  role = "",
  search = "",
) => {
  const params = { page, limit };
  if (role) params.role = role;
  if (search) params.search = search;

  const response = await api.get("/users", { params });
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await api.delete(`/users/${id}`);
  return response.data;
};
