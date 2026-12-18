const mongoose = require("mongoose");
const Doctor = require("../models/doctor.model");
const Appointment = require("../models/appointment.model");
const httpStatus = require("../utils/httpStatusCode");

const makeError = (message, statusCode) => Object.assign(new Error(message), { statusCode });
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const createDoctorService = async ({ name, specialization, fees, availableSlots } = {}) => {
  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanSpecialization = typeof specialization === "string" ? specialization.trim() : "";
  const numericFees = Number(fees);
  if (!cleanName || !cleanSpecialization) {
    throw makeError("Doctor name and specialization are required.", httpStatus.BAD_REQUEST);
  }
  if (!Number.isFinite(numericFees) || numericFees <= 0) {
    throw makeError("Fees must be a number greater than zero.", httpStatus.BAD_REQUEST);
  }
  if (!Array.isArray(availableSlots) || availableSlots.length === 0) {
    throw makeError("At least one available slot is required.", httpStatus.BAD_REQUEST);
  }

  const cleanSlots = availableSlots.map((slot) => {
    const slotDate = new Date(slot?.date);
    const slotTime = typeof slot?.time === "string" ? slot.time.trim() : "";
    if (!slot?.date || Number.isNaN(slotDate.getTime()) || !slotTime) {
      throw makeError("Each available slot needs a valid date and time.", httpStatus.BAD_REQUEST);
    }
    return { date: slotDate, time: slotTime };
  });
  return Doctor.create({ name: cleanName, specialization: cleanSpecialization, fees: numericFees, availableSlots: cleanSlots });
};

const getDoctorByIdService = async (doctorId) => {
  if (!mongoose.isValidObjectId(doctorId)) throw makeError("Doctor not found.", httpStatus.NOT_FOUND);
  const doctor = await Doctor.findById(doctorId).lean();
  if (!doctor) throw makeError("Doctor not found.", httpStatus.NOT_FOUND);
  return doctor;
};

const getAllDoctorService = async ({ search, specialization } = {}) => {
  const filter = {};
  if (typeof search === "string" && search.trim()) filter.name = { $regex: escapeRegex(search.trim()), $options: "i" };
  if (typeof specialization === "string" && specialization.trim()) {
    filter.specialization = { $regex: escapeRegex(specialization.trim()), $options: "i" };
  }

  const [doctors, bookings] = await Promise.all([
    Doctor.find(filter).sort({ name: 1 }).lean(),
    Appointment.find({ status: "booked" }).select("doctorId date time").lean(),
  ]);
  const bookedSlots = new Set(bookings.map((booking) =>
    `${booking.doctorId}:${booking.date.toISOString().slice(0, 10)}:${booking.time}`,
  ));
  return doctors.map((doctor) => ({
    ...doctor,
    availableSlots: doctor.availableSlots.filter((slot) =>
      !bookedSlots.has(`${doctor._id}:${slot.date.toISOString().slice(0, 10)}:${slot.time}`),
    ),
  }));
};

module.exports = { createDoctorService, getAllDoctorService, getDoctorByIdService };
