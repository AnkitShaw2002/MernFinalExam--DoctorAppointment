const httpStatusCode = require("../utils/httpStatusCode");



const errorHandelere = async (err, req, res, next) => {
  const statusCode = err.statusCode || httpStatusCode.SERVER_ERROR;
  return res.status(statusCode).json({
    success: false,
    message: err.message || "Internal server error",
  });
};

module.exports = errorHandelere;
