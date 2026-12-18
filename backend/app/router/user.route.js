const express = require("express");

const router = express.Router();

const userController = require("../controllers/user.controller");
const appointmentController = require("../controllers/appointment.controller");
const AuthCheck = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/allowRoles");

router.get(
  "/doctors",
  userController.listDoctors,
);

router.get(
  "/doctors/:id",
  userController.getDoctor,
);

router.get(
  "/my-appointments",
  AuthCheck,
  authorizeRoles("user"),
  appointmentController.listMine,
);

module.exports = router;
