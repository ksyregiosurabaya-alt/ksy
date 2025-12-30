require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const memberRoutes = require("./routes/memberRoutes");
const bannerRoutes = require("./routes/bannerRoutes");
const bookRoutes = require("./routes/bookRoutes");
const contentRoutes = require("./routes/contentRoutes");
const staticPageRoutes = require("./routes/staticPageRoutes");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("API KSY running"));
app.use("/api/auth", require("./routes/authRoutes"));
// app.use("/api/users", userRoutes);
// app.use("/api/members", memberRoutes);
// app.use("/api/banners", bannerRoutes);
// app.use("/api/books", bookRoutes);
// app.use("/api/contents", contentRoutes);
// app.use("/api/pages", staticPageRoutes);

module.exports = app;
