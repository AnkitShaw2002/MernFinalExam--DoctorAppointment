const User = require("../models/user.model");
const OTP = require("../models/otp.model");
const { generateAccessToken } = require("../utils/generateToken");
const httpStatus = require("../utils/httpStatusCode");
const SendEmail = require("../utils/sendMail");

const makeError = (message, statusCode) => Object.assign(new Error(message), { statusCode });
const normalizeEmail = (email) => typeof email === "string" ? email.trim().toLowerCase() : "";
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const trySendVerificationEmail = async (user) => {
  try {
    await SendEmail.verifyMail(user);
    return true;
  } catch (error) {
    console.warn("Verification email delivery failed:", error.message);
    return false;
  }
};

const registerService = async ({ name, email, password } = {}) => {
  const cleanName = typeof name === "string" ? name.trim() : "";
  const normalizedEmail = normalizeEmail(email);
  if (!cleanName) throw makeError("Name is required.", httpStatus.BAD_REQUEST);
  if (!isValidEmail(normalizedEmail)) throw makeError("A valid email is required.", httpStatus.BAD_REQUEST);
  if (typeof password !== "string" || password.length < 6 || password.length > 15) {
    throw makeError("Password must be between 6 and 15 characters.", httpStatus.BAD_REQUEST);
  }
  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    if (existingUser.isEmailVerified) {
      throw makeError("Email is already registered.", httpStatus.CONFLICT);
    }

    const emailSent = await trySendVerificationEmail(existingUser);
    return { user: existingUser, emailSent, verificationPending: true };
  }

  let user;
  try {
    user = await User.create({
      name: cleanName,
      email: normalizedEmail,
      password,
      isEmailVerified: false,
    });
  } catch (error) {
    if (error.code === 11000) throw makeError("Email is already registered.", httpStatus.CONFLICT);
    throw error;
  }

  const emailSent = await trySendVerificationEmail(user);
  return { user, emailSent, verificationPending: false };
};

const resendVerificationService = async ({ email } = {}) => {
  const normalizedEmail = normalizeEmail(email);
  if (!isValidEmail(normalizedEmail)) {
    throw makeError("A valid email is required.", httpStatus.BAD_REQUEST);
  }

  const user = await User.findOne({ email: normalizedEmail });
  if (!user) throw makeError("User not found.", httpStatus.NOT_FOUND);
  if (user.isEmailVerified) {
    throw makeError("Email is already verified. You can sign in.", httpStatus.BAD_REQUEST);
  }

  await SendEmail.verifyMail(user);
  return { emailSent: true };
};
const mailVerifyService = async ({ email, otp } = {}) => {
  const normalizedEmail = normalizeEmail(email);
  if (!isValidEmail(normalizedEmail)) throw makeError("A valid email is required.", httpStatus.BAD_REQUEST);
  if (typeof otp !== "string" || !/^\d{4}$/.test(otp)) {
    throw makeError("OTP must be exactly four digits.", httpStatus.BAD_REQUEST);
  }

  const user = await User.findOne({ email: normalizedEmail });
  if (!user) throw makeError("User not found.", httpStatus.NOT_FOUND);
  if (user.isEmailVerified) throw makeError("Email is already verified.", httpStatus.BAD_REQUEST);
  const matchedOtp = await OTP.findOne({ userId: user._id, otp }).sort({ createdAt: -1 });
  if (!matchedOtp) throw makeError("Verification code is invalid.", httpStatus.BAD_REQUEST);
  if (matchedOtp.expiresAt.getTime() < Date.now()) {
    await OTP.deleteMany({ userId: user._id });
    throw makeError("Verification code expired. Request a new code and try again.", httpStatus.BAD_REQUEST);
  }

  user.isEmailVerified = true;
  await user.save();
  await OTP.deleteMany({ userId: user._id });
};

const loginService = async ({ email, password } = {}) => {
  const normalizedEmail = normalizeEmail(email);
  if (!isValidEmail(normalizedEmail) || typeof password !== "string" || !password) {
    throw makeError("A valid email and password are required.", httpStatus.BAD_REQUEST);
  }

  const user = await User.findOne({ email: normalizedEmail }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    throw makeError("Invalid email or password.", httpStatus.UNAUTHORIZED);
  }
  if (!user.isEmailVerified) {
    throw makeError("Verify your email before signing in.", httpStatus.FORBIDDEN);
  }
  return { user, accessToken: generateAccessToken(user) };
};

module.exports = {
  registerService,
  resendVerificationService,
  loginService,
  mailVerifyService,
};


