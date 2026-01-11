require("dotenv").config();
const cors = require("cors");

const LOCAL_FE = process.env.LOCAL_FE || "";
const STAGING_FE = process.env.STAGING_FE || "";
const PROD_FE = process.env.PROD_FE || "";

const allowedOrigins = [LOCAL_FE, STAGING_FE, PROD_FE];

module.exports = cors({
  origin(origin, callback) {
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    callback(new Error("Not allowed by CORS"));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"],
});
