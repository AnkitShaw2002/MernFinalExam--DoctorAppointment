const express = require("express");

const router = express.Router();

const authController = require("../controllers/auth.controller");
const AuthCheck = require("../middleware/authMiddleware");

router.post(
  "/register",
  authController.register,
);

router.post(
  "/login",
  authController.login,
);

router.post(
  "/verify-email",
  authController.verifyEmail,
);

router.post(
  "/logout",
  AuthCheck,
  authController.logout,
);

module.exports = router;
