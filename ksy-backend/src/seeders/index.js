require("dotenv").config();
const connectDB = require("../config/db");
const userSeeder = require("./userSeeder");
const bannerSeeder = require("./bannerSeeder");
const bookSeeder = require("./bookSeeder");
const contentSeeder = require("./contentSeeder");
const memberSeeder = require("./memberSeeder");
const staticPageSeeder = require("./staticPageSeeder");

const run = async () => {
  try {
    await connectDB();

    await userSeeder();
    await bannerSeeder();
    await bookSeeder();
    await contentSeeder();
    await memberSeeder();
    await staticPageSeeder();

    await console.log("🎉 All seeders done");
    process.exit();
  } catch (error) {
    console.error("❌ Seeding error:", error);
    process.exit(1);
  }
};

run();
