const StaticPage = require("../models/staticPageModel");

exports.getStaticPage = async (req, res) => {
  const staticPages = await StaticPage.find().populate("updatedBy", "name");
  res.json(staticPages);
};

exports.getStaticPageByKey = async (req, res) => {
  const staticPage = await StaticPage.findOne({ key: req.params.key });
  res.json(staticPage);
};

exports.updateStaticPage = async (req, res) => {
  try {
    const { content, updatedBy } = req.body;

    if (!content) {
      return res.status(400).json({
        message: "Isi konten tidak boleh kosong",
      });
    }

    const staticPage = await StaticPage.findOneAndUpdate(
      { key: req.params.key },
      {
        content,
        updatedBy,
      },
    );

    res.status(200).json({
      message: "Berhasil memperbarui halaman statis",
      staticPage,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
