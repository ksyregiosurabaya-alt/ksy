const Member = require("../models/memberModel");
const bcrypt = require("bcrypt");

module.exports = async () => {
  await Member.deleteMany();

  const hash = await bcrypt.hash("member123", 10);

  await Member.create({
    name: "Member Pertama",
    email: "member@ksy.id",
    password: hash,
    status: true,
    createdBy: null,
    updatedBy: null,
  });

  console.log("✅ Member seeded");
};
