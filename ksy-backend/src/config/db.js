const mongoose = require("mongoose");
const BookPage = require("../models/bookPageModel");
const Banner = require("../models/bannerModel");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await BookPage.syncIndexes();
    await Banner.syncIndexes();

    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

module.exports = connectDB;
