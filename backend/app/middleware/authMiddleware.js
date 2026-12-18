const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const httpStatus = require("../utils/httpStatusCode");

const authMiddleware = async (req, res, next) => {
  const bearerToken = req.headers.authorization?.match(/^Bearer\s+(.+)$/i)?.[1];
  const token = req.cookies?.accessToken || req.cookies?.token || bearerToken;

  if (!token) {
    return res.status(httpStatus.UNAUTHORIZED).json({
      success: false,
      message: "Please log in to continue.",
    });
  }

  let tokenData;
  try {
    tokenData = jwt.verify(
      token,
      process.env.JWT_ACCESS_SECRET_KEY || process.env.JWT_SECRET_KEY,
    );
    if (tokenData.tokenType && tokenData.tokenType !== "access") {
      throw new Error("Invalid token type.");
    }
  } catch (error) {
    return res.status(httpStatus.UNAUTHORIZED).json({
      success: false,
      message: "Invalid or expired access token.",
    });
  }

  try {
    const user = await User.findById(tokenData._id).select("name email role isEmailVerified");
    if (!user) {
      return res.status(httpStatus.UNAUTHORIZED).json({
        success: false,
        message: "Account not found.",
      });
    }
    if (!user.isEmailVerified) {
      return res.status(httpStatus.FORBIDDEN).json({
        success: false,
        message: "Verify your email before continuing.",
      });
    }
    req.user = {
      _id: user._id,
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
    return next();
  } catch (error) {
    return next(error);
  }
};

module.exports = authMiddleware;

