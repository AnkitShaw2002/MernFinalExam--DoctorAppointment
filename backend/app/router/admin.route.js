const express = require("express");

const router = express.Router();

const adminController = require("../controllers/admin.controller");
const appointmentController = require("../controllers/appointment.controller");
const AuthCheck = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/allowRoles");

router.post(
  "/doctors",
  AuthCheck,
  authorizeRoles("admin"),
  adminController.createDoctor,
);

router.get(
  "/all-appointments",
  AuthCheck,
  authorizeRoles("admin"),
  appointmentController.listAll,
);

module.exports = router;
