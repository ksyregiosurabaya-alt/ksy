require("dotenv").config();
const connectDB = require("../config/db");
const userSeeder = require("./userSeeder");

const run = async () => {
  await connectDB();

  await userSeeder();

  console.log("🎉 All seeders done");
  process.exit();
};

run();
