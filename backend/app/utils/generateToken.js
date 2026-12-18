const jwt = require("jsonwebtoken");

const ACCESS_TOKEN_LIFETIME = "30d";

const generateAccessToken = (user) => jwt.sign(
  { _id: user._id, role: user.role, tokenType: "access" },
  process.env.JWT_ACCESS_SECRET_KEY || process.env.JWT_SECRET_KEY,
  { expiresIn: ACCESS_TOKEN_LIFETIME },
);

module.exports = { generateAccessToken, ACCESS_TOKEN_LIFETIME };
