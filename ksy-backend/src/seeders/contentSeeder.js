const Content = require("../models/contentModel");

module.exports = async () => {
  await Content.deleteMany();

  await Content.create({
    type: "reflection",
    title: "Renungan Perdana KSY",
    author: "Admin",
    content: "<p>Ini adalah renungan pertama di KSY.</p>",
    coverUrl: "https://placehold.co/1200x400",
    isPublished: true,
    status: true,
    createdBy: null,
    updatedBy: null,
  });

  console.log("✅ Content seeded");
};
