require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const corsMiddleware = require("./middlewares/cors");
const auth = require("./middlewares/auth");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const memberRoutes = require("./routes/memberRoutes");
const bannerRoutes = require("./routes/bannerRoutes");
const bookRoutes = require("./routes/bookRoutes");
const contentRoutes = require("./routes/contentRoutes");
const staticPageRoutes = require("./routes/staticPageRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const publicStaticPageRoutes = require("./routes/public/staticPageRoutes");
const publicBannerRoutes = require("./routes/public/bannerRoutes");
const publicContentRoutes = require("./routes/public/contentRoutes");
const publicBookRoutes = require("./routes/public/bookRoutes");

connectDB();

const app = express();

app.use(corsMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => res.send("API KSY running"));
app.use("/api/auth", authRoutes);

app.use("/api/user", auth, userRoutes);
app.use("/api/member", auth, memberRoutes);
app.use("/api/banner", auth, bannerRoutes);
app.use("/api/book", auth, bookRoutes);
app.use("/api/upload", auth, uploadRoutes);
app.use("/api/content", auth, contentRoutes);
app.use("/api/static-page", auth, staticPageRoutes);

app.use("/api/public/static-page", publicStaticPageRoutes);
app.use("/api/public/banner", publicBannerRoutes);
app.use("/api/public/content", publicContentRoutes);
app.use("/api/public/book", publicBookRoutes);

module.exports = app;
