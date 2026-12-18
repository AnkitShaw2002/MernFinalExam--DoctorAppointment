const express = require("express");
const http = require("http");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");
require("dotenv").config();

const connectDB = require("./app/config/dbCon");
const apiRoutes = require("./app/router");
const errorHandler = require("./app/middleware/errorHandelere.middleware");

const app = express();
const server = http.createServer(app);
const configuredFrontendOrigins = (process.env.FRONTEND_USER_ADMIN_URL || "")
  .split(",")
  .map((value) => {
    try {
      return new URL(value.trim()).origin;
    } catch {
      return "";
    }
  })
  .filter(Boolean);
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  "http://localhost:3007",
  ...configuredFrontendOrigins,
];

app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api", apiRoutes);
app.use((req, res) => res.status(404).json({ success: false, message: "Route not found" }));
app.use(errorHandler);

const port = Number(process.env.PORT) || 4000;
server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${port} is already in use. Stop the existing server or choose another PORT.`);
  } else {
    console.error("HTTP server failed:", error.message);
  }
  process.exit(1);
});

const startServer = async () => {
  try {
    await connectDB();
    server.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exitCode = 1;
  }
};

if (require.main === module) startServer();

module.exports = { app, server, startServer };
