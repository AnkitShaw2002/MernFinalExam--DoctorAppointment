const express = require("express");

const router = express.Router();

const appointmentController = require("../controllers/appointment.controller");
const AuthCheck = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/allowRoles");

router.post(
  "/appointments",
  AuthCheck,
  authorizeRoles("user"),
  appointmentController.book,
);

router.patch(
  "/appointments/:id/cancel",
  AuthCheck,
  authorizeRoles("user"),
  appointmentController.cancel,
);

module.exports = router;
