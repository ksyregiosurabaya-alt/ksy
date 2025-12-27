const User = require("../models/userModel");
const bcrypt = require("bcrypt");

module.exports = async () => {
  await User.deleteMany();

  const hash = await bcrypt.hash("admin123", 10);

  await User.create({
    name: "Administrator",
    username: "admin",
    password: hash,
    status: true,
    createdBy: null,
    updatedBy: null,
  });

  console.log("✅ Admin user seeded");
};
