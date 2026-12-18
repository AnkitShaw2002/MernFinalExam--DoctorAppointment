const { getAllDoctorService, getDoctorByIdService } = require("../services/doctor.service");
const httpStatus = require("../utils/httpStatusCode");

class UserController {
  async listDoctors(req, res) {
    const doctors = await getAllDoctorService(req.query);
    return res.status(httpStatus.OK).json({ success: true, data: doctors });
  }

  async getDoctor(req, res) {
    const doctor = await getDoctorByIdService(req.params.id);
    return res.status(httpStatus.OK).json({ success: true, data: doctor });
  }
}
module.exports = new UserController();
