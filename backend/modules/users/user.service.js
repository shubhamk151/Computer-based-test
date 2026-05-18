import generateToken from "../../utils/generateToken.js";
import ApiError from "../../utils/ApiError.js";
import { registerSchema } from "./user.validation.js";
import UserRepository from "./user.repository.js";

// Create a new student
const register = async (studentData) => {
  const { fullName, email, password } = studentData;

  // Check if the email already exist
  const existingStudent = await UserRepository.findUserByEmail(email);

  if (existingStudent) {
    throw new ApiError(400, "Email already in use");
  }

  // Create the new student
  const newUser = await UserRepository.createUser({
    fullName,
    email,
    password,
    role: "student",
  });

  // Generate a token for the new student
  const token = generateToken(newUser);

  return { user: newUser, token };
};

// Login a student
const login = async (email, password) => {
  const user = await UserRepository.findUserByEmail(email);

  if (!user) {
    throw new ApiError(400, "Invalid email or password");
  }

  const isMatch = user.password === password;

  if (!isMatch) {
    throw new ApiError(400, "Invalid email or password");
  }
  const token = generateToken(user);

  return { user: user, token };
};

// Get student profile
const getProfile = async (userId) => {
  const user = await UserRepository.findUserById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user;
};

// Get all users with filters
const getAllUsers = async (filters) => {
  const { page = 1, limit = 10, role = "", search = "" } = filters;
  const offset = (page - 1) * limit;

  return await UserRepository.getAllUsers({
    offset,
    limit,
    role,
    search,
  });
};

// Delete a user
const deleteUser = async (userId) => {
  const user = await UserRepository.findUserById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return await UserRepository.deleteUser(userId);
};

export default { register, login, getProfile, getAllUsers, deleteUser };
