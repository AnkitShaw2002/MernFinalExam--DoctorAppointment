require("dotenv").config();
const nodemailer = require("nodemailer");
const emailConnectionTimeout = Number(process.env.EMAIL_TIMEOUT_MS) ||
  (process.env.NODE_ENV === "production" ? 10000 : 4000);
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: true, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  connectionTimeout: emailConnectionTimeout,
  greetingTimeout: emailConnectionTimeout,
  socketTimeout: 150000,
});
module.exports = transporter;
