import express from "express";
import * as userController from "./userAuth.controller.js";
import validate from "../../middlewares/validate.middleware.js";
import protect from "../../middlewares/auth.middleware.js";
import authorizeRoles from "../../middlewares/role.middleware.js";

import { registerSchema, loginSchema } from "./user.validation.js";

const router = express.Router();

router.post("/register", validate(registerSchema), userController.register);
router.post("/login", validate(loginSchema), userController.login);
router.post("/logout", userController.logout);
router.get(
  "/profile",
  protect,
  authorizeRoles("super admin", "admin", "student"),
  userController.getProfile,
);

// Admin endpoints
router.get(
  "/",
  protect,
  authorizeRoles("super admin", "admin"),
  userController.getAllUsers,
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("super admin", "admin"),
  userController.deleteUser,
);

export default router;
