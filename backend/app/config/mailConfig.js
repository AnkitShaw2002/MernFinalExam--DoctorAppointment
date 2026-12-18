const dns = require("node:dns").promises;
const nodemailer = require("nodemailer");

const createMailTransport = async () => {
  const hostname = (process.env.EMAIL_HOST || "").trim().replace(/^['"]|['"]$/g, "");
  const port = Number(process.env.EMAIL_PORT) || 465;
  if (!hostname) throw new Error("EMAIL_HOST is not configured.");

  // dns.lookup uses the operating system resolver, which works on networks
  // where Node's c-ares resolve4/resolve6 requests are blocked or time out.
  const { address } = await dns.lookup(hostname, { family: 4 });
  const timeout = Number(process.env.EMAIL_TIMEOUT_MS) || 10000;

  return nodemailer.createTransport({
    host: address,
    port,
    secure: port === 465,
    tls: { servername: hostname },
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    connectionTimeout: timeout,
    greetingTimeout: timeout,
    socketTimeout: 30000,
  });
};

module.exports = createMailTransport;
