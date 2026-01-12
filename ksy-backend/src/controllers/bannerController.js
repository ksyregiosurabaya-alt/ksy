const Banner = require("../models/bannerModel");
const normalizeFields = require("../utils/normalizeFields");
const uploadImageWebp = require("../utils/uploadImageWebp");
const mongoose = require("mongoose");
const formidable = require("formidable").IncomingForm;

exports.createBanner = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const form = new formidable();

    form.parse(req, async (error, fields, files) => {
      const file = Object.keys(files).length > 0 ? files.file[0] : null;
      const { title, order, createdBy } = normalizeFields(fields);

      if (!title || !order || !file) {
        return res.status(400).json({
          message: "Semua kolom wajib diisi",
        });
      }

      const imageUrl = await uploadImageWebp(file, "banners");

      const bannerWithSelectionOrder = await Banner.findOne({
        order,
        status: true,
      });
      if (bannerWithSelectionOrder) {
        await Banner.updateMany(
          { status: true, order: { $gte: Number(order) } },
          { $inc: { order: 1 } },
          { session }
        );
      }

      const banner = await Banner.create(
        [
          {
            title,
            imageUrl,
            order,
            createdBy,
          },
        ],
        { session }
      );

      await session.commitTransaction();
      session.endSession();
      res.status(201).json({
        message: "Berhasil menambahkan banner baru",
        banner,
      });
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    if (error.codeName === "DuplicateKey" || error.code === 11000) {
      res.status(400).json({ message: "Urutan banner sudah digunakan" });
    } else {
      res.status(400).json({ message: error.message });
    }
  }
};

exports.getBanners = async (req, res) => {
  const banners = await Banner.find({ status: true })
    .populate("createdBy", "name")
    .populate("updatedBy", "name");
  res.json(banners);
};

exports.getBannerById = async (req, res) => {
  const banner = await Banner.findOne({ _id: req.params.id, status: true });
  res.json(banner);
};

exports.getTotalBanner = async (req, res) => {
  const banner = await Banner.countDocuments({ status: true });
  res.json(banner);
};

exports.updateBanner = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const form = new formidable();

    form.parse(req, async (error, fields, files) => {
      const bannerId = req.params.id;
      const file = Object.keys(files).length > 0 ? files.file[0] : null;
      const { title, imageUrl, order, updatedBy } = normalizeFields(fields);

      if (!title || !imageUrl || !order) {
        return res.status(400).json({
          message: "Semua kolom wajib diisi",
        });
      }

      let newData = { title, order, imageUrl, updatedBy };
      let banner;
      if (file) {
        newData = {
          ...newData,
          imageUrl: await uploadImageWebp(file, "banners"),
        };
      }

      const existingBanner = await Banner.findOne(
        {
          _id: bannerId,
          status: true,
        },
        null,
        { session }
      );
      const existingOrder = existingBanner.order;

      if (existingOrder !== order) {
        await Banner.updateOne({ _id: bannerId }, { order: null }, { session });

        const targetBanner = await Banner.findOne(
          { order, status: true },
          null,
          { session }
        );

        if (targetBanner) {
          await Banner.updateOne(
            { _id: targetBanner._id },
            { order: existingOrder, updatedBy },
            { session }
          );
        }

        newData = { ...newData, order };
        banner = await Banner.updateOne({ _id: bannerId }, newData, {
          session,
        });
      } else {
        banner = await Banner.findByIdAndUpdate(bannerId, newData, {
          session,
        });
      }

      await session.commitTransaction();
      session.endSession();
      res.status(200).json({
        message: "Berhasil memperbarui data banner",
        banner,
      });
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    if (error.codeName === "DuplicateKey" || error.code === 11000) {
      res.status(400).json({ message: "Urutan banner sudah digunakan" });
    } else {
      res.status(400).json({ message: error.message });
    }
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
      message: "Berhasil memperbaharui status publikasi banner",
      banner,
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
