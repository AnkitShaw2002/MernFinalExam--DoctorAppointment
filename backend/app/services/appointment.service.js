const mongoose = require("mongoose");
const Appointment = require("../models/appointment.model");
const Doctor = require("../models/doctor.model");
const httpStatus = require("../utils/httpStatusCode");

const makeError = (message, statusCode) => Object.assign(new Error(message), { statusCode });
const dayKey = (value) => new Date(value).toISOString().slice(0, 10);

const createAppointmentService = async ({ date, time, userId, doctorId } = {}) => {
  if (!doctorId || !date || typeof time !== "string" || !time.trim()) {
    throw makeError("Doctor, date, and time are required.", httpStatus.BAD_REQUEST);
  }
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) throw makeError("A valid appointment date is required.", httpStatus.BAD_REQUEST);
  if (!mongoose.isValidObjectId(doctorId)) throw makeError("Doctor not found.", httpStatus.NOT_FOUND);

  const doctor = await Doctor.findById(doctorId).select("availableSlots").lean();
  if (!doctor) throw makeError("Doctor not found.", httpStatus.NOT_FOUND);
  const requestedDay = dayKey(parsedDate);
  const normalizedTime = time.trim();
  const offered = doctor.availableSlots.some((slot) => dayKey(slot.date) === requestedDay && slot.time === normalizedTime);
  if (!offered) throw makeError("The selected time is not available for this doctor.", httpStatus.BAD_REQUEST);

  try {
    return await Appointment.create({
      userId,
      doctorId,
      date: new Date(`${requestedDay}T00:00:00.000Z`),
      time: normalizedTime,
    });
  } catch (error) {
    if (error.code === 11000) throw makeError("This doctor and time slot are already booked.", httpStatus.CONFLICT);
    throw error;
  }
};

const getMyAppointmentService = async (userId) => Appointment.find({ userId })
  .sort({ date: 1, time: 1 })
  .populate("doctorId", "name specialization fees")
  .lean();

const getAllAppointmentService = async () => Appointment.aggregate([
  { $sort: { date: 1, time: 1 } },
  { $lookup: { from: "users", localField: "userId", foreignField: "_id", as: "patient" } },
  { $unwind: { path: "$patient", preserveNullAndEmptyArrays: true } },
  { $lookup: { from: "doctors", localField: "doctorId", foreignField: "_id", as: "doctor" } },
  { $unwind: { path: "$doctor", preserveNullAndEmptyArrays: true } },
  { $project: { userId: 0, doctorId: 0, "patient.password": 0, "patient.__v": 0, "doctor.__v": 0 } },
]);

const cancelAppointmentService = async ({ appointmentId, userId }) => {
  if (!mongoose.isValidObjectId(appointmentId)) throw makeError("Appointment not found.", httpStatus.NOT_FOUND);
  const appointment = await Appointment.findOneAndUpdate(
    { _id: appointmentId, userId, status: "booked" },
    { $set: { status: "cancelled" } },
    { new: true, runValidators: true },
  ).populate("doctorId", "name specialization fees");
  if (!appointment) throw makeError("Booked appointment not found.", httpStatus.NOT_FOUND);
  return appointment;
};

module.exports = { createAppointmentService, getMyAppointmentService, getAllAppointmentService, cancelAppointmentService };
