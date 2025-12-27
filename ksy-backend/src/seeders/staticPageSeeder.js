const StaticPage = require("../models/staticPageModel");

module.exports = async () => {
  await StaticPage.deleteMany();

  await StaticPage.create(
    {
      key: "about",
      content: "<h1>Tentang Kami</h1><p>Komunitas Sahabat Yesus (KSY)...</p>",
      updatedBy: null,
    },
    {
      key: "contact",
      content: "<h1>Kontak Kami</h1><p>Komunitas Sahabat Yesus (KSY)...</p>",
      updatedBy: null,
    }
  );

  console.log("✅ Static Page seeded");
};
