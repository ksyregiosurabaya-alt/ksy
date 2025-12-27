const Banner = require("../models/bannerModel");

module.exports = async () => {
  await Banner.deleteMany();

  await Banner.create({
    title: "Selamat Datang di KSY",
    imageUrl: "https://placehold.co/1200x400",
    order: 1,
    isPublished: true,
    status: true,
    createdBy: null,
    updatedBy: null,
  });

  console.log("✅ Banner seeded");
};
