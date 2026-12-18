const { createDoctorService } = require("../services/doctor.service");
const httpStatus = require("../utils/httpStatusCode");

class AdminController {
  async createDoctor(req, res) {
    const doctor = await createDoctorService(req.body);
    return res.status(httpStatus.CREATED).json({ success: true, message: "Doctor created successfully.", data: doctor });
  }
}
module.exports = new AdminController();
