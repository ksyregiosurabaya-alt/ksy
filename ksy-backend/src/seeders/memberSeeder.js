const Member = require("../models/memberModel");
const bcrypt = require("bcrypt");

module.exports = async () => {
  await Member.deleteMany();

  const hash = await bcrypt.hash("member123", 10);

  await Member.create({
    name: "Member Pertama",
    email: "member@ksy.id",
    password: hash,
    placeOfBirth: "Jakarta",
    dateOfBirth: new Date("1990-01-01"),
    address: "Jl. Contoh No. 123, Jakarta",
    phoneNumber: "081234567890",
    joinDate: new Date(),
    memberStatus: "inaugurated",
    status: true,
    createdBy: null,
    updatedBy: null,
  });

  console.log("✅ Member seeded");
};
