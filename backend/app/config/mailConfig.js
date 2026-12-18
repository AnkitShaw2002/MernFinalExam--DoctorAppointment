require("dotenv").config();
const nodemailer = require("nodemailer");
const host = process.env.EMAIL_HOST?.trim();
const port = Number(process.env.EMAIL_PORT) || 465;
const emailUser = process.env.EMAIL_USER?.trim();
const rawEmailPassword = process.env.EMAIL_PASS || "";
const emailPassword = host?.toLowerCase() === "smtp.gmail.com"
  ? rawEmailPassword.replace(/\s+/g, "")
  : rawEmailPassword;
// const emailConnectionTimeout = Number(process.env.EMAIL_TIMEOUT_MS) ||
//   (process.env.NODE_ENV === "production" ? 10000 : 4000);
const transporter = nodemailer.createTransport({
  host,
  port,
  secure: port === 465,
  auth: {
    user: emailUser,
    pass: emailPassword,
  },
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 150000,
});
module.exports = transporter;
