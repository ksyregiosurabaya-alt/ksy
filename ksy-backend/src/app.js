require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const supabase = require("./config/supabase");

const userRoutes = require("./routes/userRoutes");
const memberRoutes = require("./routes/memberRoutes");
const bannerRoutes = require("./routes/bannerRoutes");
const bookRoutes = require("./routes/bookRoutes");
const contentRoutes = require("./routes/contentRoutes");
const staticPageRoutes = require("./routes/staticPageRoutes");
const uploadRoutes = require("./routes/uploadRoutes");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("API KSY running"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/user", userRoutes);
app.use("/api/member", memberRoutes);
// app.use("/api/banner", bannerRoutes);
app.use("/api/book", bookRoutes);
app.use("/api/upload", uploadRoutes);
// app.use("/api/content", contentRoutes);
// app.use("/api/page", staticPageRoutes);

module.exports = app;
