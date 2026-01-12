const Content = require("../models/contentModel");

module.exports = async () => {
  await Content.deleteMany();

  await Content.create({
    type: "article",
    title: "Artikel Perdana KSY",
    author: "Admin",
    content: "<p>Ini adalah artikel pertama di KSY.</p>",
    coverUrl: "https://placehold.co/1200x400",
    isPublished: true,
    status: true,
    createdBy: null,
    updatedBy: null,
  });

  console.log("✅ Content seeded");
};
