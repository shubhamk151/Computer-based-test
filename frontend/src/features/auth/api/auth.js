import api from "../../../api/axios";

export const loginUser = async (data) => {
  const response = await api.post("/users/login", data);
  return response.data;
};

export const signupUser = async (data) => {
  const response = await api.post("/users/register", data);
  return response.data;
};

export const logoutUser = async () => {
  const response = await api.post("/users/logout");
  return response.data;
};
