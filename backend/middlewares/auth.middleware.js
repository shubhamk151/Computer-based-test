import jwt from "jsonwebtoken";
import ApiError from "../utils/ApiError.js";

const protect = (req, res, next) => {
  const token = req.cookies.auth_token;

  if (!token) {
    return next(new ApiError(401, "Access denied. No token provided."));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return next(new ApiError(401, "Invalid token."));
  }
};

export default protect;
