const Banner = require("../models/bannerModel");
const { normalizeFields } = require("../utils/normalizeFields");
const formidable = require("formidable").IncomingForm;

exports.createBanner = async (req, res) => {
  try {
    const form = new formidable();

    form.parse(req, async (error, fields, files) => {
      const file = Object.keys(files).length > 0 ? files.file[0] : null;
      const { title, order, createdBy } = normalizeFields(fields);

      if (!title || !order) {
        return res.status(400).json({
          message: "Semua kolom wajib diisi",
        });
      }

      const imageUrl = file
        ? await uploadImageWebp(file, "banners")
        : "https://placehold.co/300x450";

      const banner = await Banner.create({
        title,
        imageUrl,
        order,
        createdBy,
      });

      res.status(201).json({
        message: "Berhasil menambahkan banner baru",
        banner,
      });
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getBanners = async (req, res) => {
  const users = await Banner.find({ status: true })
    .populate("createdBy", "name")
    .populate("updatedBy", "name");
  res.json(users);
};

exports.getBannerById = async (req, res) => {
  const banner = await Banner.findOne({ _id: req.params.id, status: true });
  res.json(banner);
};

exports.updateBanner = async (req, res) => {
  try {
    const form = new formidable();

    form.parse(req, async (error, fields, files) => {
      const file = Object.keys(files).length > 0 ? files.file[0] : null;
      const { title, imageUrl, order, updatedBy } = normalizeFields(fields);

      if (!title || !imageUrl || !order) {
        return res.status(400).json({
          message: "Semua kolom wajib diisi",
        });
      }

      let newData = { title, order, updatedBy };
      if (file) {
        newData = {
          ...newData,
          imageUrl: await uploadImageWebp(file, "banners"),
        };
      }

      const banner = await Banner.findByIdAndUpdate(req.params.id, newData, {
        new: true,
      });

      res.status(200).json({
        message: "Berhasil memperbarui data banner",
        user: banner,
      });
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.publishBanner = async (req, res) => {
  try {
    const { isPublished, updatedBy } = req.body;

    const banner = await Banner.findByIdAndUpdate(req.params.id, {
      isPublished,
      updatedBy,
    });

    res.status(200).json({
      message: "Berhasil mengubah status publikasi banner",
      book,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteBanner = async (req, res) => {
  try {
    const { updatedBy } = req.body;

    const banner = await Banner.findByIdAndUpdate(req.params.id, {
      status: false,
      updatedBy,
    });

    res.status(200).json({
      message: "Berhasil menghapus data banner",
      banner,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
