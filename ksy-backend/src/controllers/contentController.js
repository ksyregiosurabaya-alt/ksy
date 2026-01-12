const Content = require("../models/contentModel");
const normalizeFields = require("../utils/normalizeFields");
const uploadImageWebp = require("../utils/uploadImageWebp");
const mongoose = require("mongoose");
const formidable = require("formidable").IncomingForm;

exports.createContent = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const form = new formidable();

    form.parse(req, async (error, fields, files) => {
      const file = Object.keys(files).length > 0 ? files.file[0] : null;
      const { type, title, author, content, createdBy } =
        normalizeFields(fields);

      if (!type || !title || !content) {
        return res.status(400).json({
          message: "Tipe/Judul/Konten wajib diisi",
        });
      }

      const coverUrl = file
        ? await uploadImageWebp(file, "contents")
        : "https://placehold.co/1200x400";

      const newContent = await Content.create(
        [
          {
            type,
            title,
            author,
            coverUrl,
            content,
            createdBy,
          },
        ],
        { session }
      );

      await session.commitTransaction();
      session.endSession();
      res.status(201).json({
        message: "Berhasil menambahkan konten baru",
        content: newContent,
      });
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    res.status(400).json({ message: error.message });
  }
};

exports.getContents = async (req, res) => {
  const contents = await Content.find({ status: true })
    .populate("createdBy", "name")
    .populate("updatedBy", "name");
  res.json(contents);
};

exports.getContentById = async (req, res) => {
  const content = await Content.findOne({ _id: req.params.id, status: true });
  res.json(content);
};

exports.updateContent = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const form = new formidable();

    form.parse(req, async (error, fields, files) => {
      const contentId = req.params.id;
      const file = Object.keys(files).length > 0 ? files.file[0] : null;
      const { type, title, author, coverUrl, content, updatedBy } =
        normalizeFields(fields);

      if (!type || !title || !content) {
        return res.status(400).json({
          message: "Tipe/Judul/Konten wajib diisi",
        });
      }

      let newCoverUrl = coverUrl ? coverUrl : "https://placehold.co/1200x400";
      if (file) {
        newCoverUrl = await uploadImageWebp(file, "contents");
      }

      const newContent = await Content.findByIdAndUpdate(
        contentId,
        {
          type,
          title,
          author,
          content,
          coverUrl: newCoverUrl,
          updatedBy,
        },
        {
          session,
        }
      );

      await session.commitTransaction();
      session.endSession();
      res.status(200).json({
        message: "Berhasil memperbarui data konten",
        content: newContent,
      });
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    res.status(400).json({ message: error.message });
  }
};

exports.publishContent = async (req, res) => {
  try {
    const { isPublished, updatedBy } = req.body;

    const content = await Content.findByIdAndUpdate(req.params.id, {
      isPublished,
      updatedBy,
    });

    res.status(200).json({
      message: "Berhasil memperbaharui status publikasi konten",
      content,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteContent = async (req, res) => {
  try {
    const { updatedBy } = req.body;

    const content = await Content.findByIdAndUpdate(req.params.id, {
      status: false,
      updatedBy,
    });

    res.status(200).json({
      message: "Berhasil menghapus data content",
      content,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
