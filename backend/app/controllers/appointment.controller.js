const { createAppointmentService, getAllAppointmentService, getMyAppointmentService, cancelAppointmentService } = require("../services/appointment.service");
const httpStatus = require("../utils/httpStatusCode");

class AppointmentController {
  async book(req, res) {
    const appointment = await createAppointmentService({ ...req.body, userId: req.user._id });
    return res.status(httpStatus.CREATED).json({ success: true, message: "Appointment booked successfully.", data: appointment });
  }

  async listMine(req, res) {
    const appointments = await getMyAppointmentService(req.user._id);
    return res.status(httpStatus.OK).json({ success: true, data: appointments });
  }

  async listAll(req, res) {
    const appointments = await getAllAppointmentService();
    return res.status(httpStatus.OK).json({ success: true, data: appointments });
  }

  async cancel(req, res) {
    const appointment = await cancelAppointmentService({ appointmentId: req.params.id, userId: req.user._id });
    return res.status(httpStatus.OK).json({ success: true, message: "Appointment cancelled.", data: appointment });
  }
}
module.exports = new AppointmentController();
