const httpStatus = require("../utils/httpStatusCode");

const allowRoles = (...allowedRoles) => (req, res, next) => {
  if (!req.user) {
    return res.status(httpStatus.UNAUTHORIZED).json({
      success: false,
      message: "Unauthorized.",
    });
  }

  if (!allowedRoles.includes(req.user.role)) {
    return res.status(httpStatus.FORBIDDEN).json({
      success: false,
      message: "Access denied.",
    });
  }

  return next();
};

module.exports = allowRoles;
