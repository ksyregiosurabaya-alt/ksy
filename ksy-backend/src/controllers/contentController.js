const Content = require("../models/contentModel");
const normalizeFields = require("../utils/normalizeFields");
const uploadImageWebp = require("../utils/uploadImageWebp");
const parseForm = require("../utils/parseForm");
const translateError = require("../utils/errorTranslator");
const mongoose = require("mongoose");

exports.createContent = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { fields, files } = await parseForm(req);

    const file = Object.keys(files).length > 0 ? files.file?.[0] : null;
    const { type, title, author, content, createdBy } = normalizeFields(fields);

    if (!type || !title || !content) {
      throw new Error("Tipe/Judul/Konten wajib diisi");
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
      { session },
    );

    await session.commitTransaction();
    session.endSession();
    res.status(201).json({
      message: "Berhasil menambahkan konten baru",
      content: newContent,
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    res.status(500).json({ message: translateError(error) });
  }
};

exports.getContents = async (req, res) => {
  const contents = await Content.find({ status: true })
    .populate("createdBy", "name")
    .populate("updatedBy", "name");
  res.json(contents);
};

exports.getNewestContents = async (req, res) => {
  const contents = await Content.find({ status: true, isPublished: true })
    .sort({ createdAt: -1 })
    .limit(3);
  res.json(contents);
};

exports.getPublishedContent = async (req, res) => {
  const { page = 1, limit = 10, type = "all" } = req.query;
  const pageNumber = Number(page);
  const limitNumber = Number(limit);
  const skip = (pageNumber - 1) * limitNumber;

  const query = {
    status: true,
    isPublished: true,
  };

  if (type !== "all") {
    query.type = type;
  }

  const [contents, total, totalAllDocument, typeCounts] = await Promise.all([
    Content.find(query).skip(skip).limit(limitNumber).sort({ updatedAt: -1 }),
    Content.countDocuments(query),
    Content.countDocuments({
      status: true,
      isPublished: true,
    }),
    Content.aggregate([
      {
        $match: {
          status: true,
          isPublished: true,
        },
      },
      {
        $group: {
          _id: "$type",
          count: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]),
  ]);

  const formattedTypeCounts = [
    { name: "all", count: totalAllDocument },
    ...typeCounts.map((item) => ({
      name: item._id,
      count: item.count,
    })),
  ];

  res.json({
    contents,
    totalPages: Math.ceil(total / limitNumber),
    typeCounts: formattedTypeCounts,
  });
};

exports.getPublishedContentById = async (req, res) => {
  const content = await Content.findOne({
    _id: req.params.id,
    status: true,
    isPublished: true,
  });
  res.json(content);
};

exports.getContentById = async (req, res) => {
  const content = await Content.findOne({ _id: req.params.id, status: true });
  res.json(content);
};

exports.updateContent = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { fields, files } = await parseForm(req);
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
      },
    );

    await session.commitTransaction();
    session.endSession();
    res.status(200).json({
      message: "Berhasil memperbarui data konten",
      content: newContent,
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    res.status(500).json({ message: translateError(error) });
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
    res.status(500).json({ message: translateError(error) });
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
    res.status(500).json({ message: translateError(error) });
  }
};
