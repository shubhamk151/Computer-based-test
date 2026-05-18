import studentService from "./user.service.js";
import asyncHandler from "../../middlewares/asyncHandler.js";
import ApiError from "../../utils/ApiError.js";
import { cloneDeep } from "sequelize/lib/utils";

const getCookieOptions = () => {
  const isProduction = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 12 * 60 * 60 * 1000, // 12 hours
  };
};

export const register = asyncHandler(async (req, res) => {
  const { user, token } = await studentService.register(req.body);
  res.cookie("auth_token", token, getCookieOptions());
  res.status(201).json({
    success: true,
    user,
  });
});

export const login = asyncHandler(async (req, res) => {
  const { user, token } = await studentService.login(
    req.body.email,
    req.body.password,
  );
  res.cookie("auth_token", token, getCookieOptions());
  res.status(200).json({
    success: true,
    user,
  });
});

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("auth_token", getCookieOptions());
  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});

export const getAllUsers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, role = "", search = "" } = req.query;
  const result = await studentService.getAllUsers({
    page: parseInt(page),
    limit: parseInt(limit),
    role,
    search,
  });
  res.status(200).json({
    success: true,
    users: result.rows,
    meta: {
      total: result.count,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(result.count / parseInt(limit)),
    },
  });
});

export const deleteUser = asyncHandler(async (req, res) => {
  await studentService.deleteUser(req.params.id);
  res.status(200).json({
    success: true,
    message: "User deleted successfully",
  });
});

export const getProfile = asyncHandler(async (req, res) => {
  const user = await studentService.getProfile(req.user.id);
  res.status(200).json({
    success: true,
    user,
  });
});
