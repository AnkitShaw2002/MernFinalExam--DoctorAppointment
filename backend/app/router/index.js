const express = require("express");

const router = express.Router();

const authRoutes = require("./auth.route");
const userRoutes = require("./user.route");
const adminRoutes = require("./admin.route");
const appointmentRoutes = require("./appointment.route");

router.use(authRoutes);
router.use(userRoutes);
router.use(adminRoutes);
router.use(appointmentRoutes);

module.exports = router;
