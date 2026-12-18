const { registerService, loginService, mailVerifyService } = require("../services/auth.service");
const httpStatus = require("../utils/httpStatusCode");
const { ACCESS_TOKEN_LIFETIME } = require("../utils/generateToken");

const accessCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 30 * 24 * 60 * 60 * 1000,
});

class AuthController {
  async register(req, res) {
    const { user } = await registerService(req.body);
    return res.status(httpStatus.CREATED).json({
      success: true,
      message: "Account created successfully. Email verification is pending.",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        isEmailVerified: user.isEmailVerified,
      },
    });
  }

  async verifyEmail(req, res) {
    await mailVerifyService(req.body);
    return res.status(httpStatus.OK).json({
      success: true,
      message: "Email verified successfully.",
    });
  }

  async login(req, res) {
    const { user, accessToken } = await loginService(req.body);
    res.cookie("accessToken", accessToken, accessCookieOptions());

    return res.status(httpStatus.OK).json({
      success: true,
      message: "Login successful.",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        accessToken,
        tokenType: "Bearer",
        expiresIn: ACCESS_TOKEN_LIFETIME,
      },
    });
  }

  async logout(req, res) {
    res.clearCookie("accessToken", accessCookieOptions());
    res.clearCookie("token", accessCookieOptions());
    return res.status(httpStatus.OK).json({
      success: true,
      message: "Logout successful.",
    });
  }
}

module.exports = new AuthController();

