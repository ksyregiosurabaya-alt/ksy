const Book = require("../models/bookModel");
const BookPage = require("../models/bookPageModel");
const normalizeFields = require("../utils/normalizeFields");
const uploadImageWebp = require("../utils/uploadImageWebp");
const parseForm = require("../utils/parseForm");
const translateError = require("../utils/errorTranslator");
const mongoose = require("mongoose");

exports.getBooks = async (req, res) => {
  const books = await Book.find({ status: true })
    .populate("createdBy", "name")
    .populate("updatedBy", "name");
  res.json(books);
};

exports.getPublishedBook = async (req, res) => {
  const { search = "", page = 1, limit = 10 } = req.query;
  const skip = (page - 1) * limit;
  const [books, total] = await Promise.all([
    Book.find({
      title: { $regex: search, $options: "i" },
      status: true,
      isPublished: true,
    })
      .skip(skip)
      .limit(limit),
    Book.countDocuments({
      title: { $regex: search, $options: "i" },
      status: true,
      isPublished: true,
    }),
  ]);

  res.json({
    books,
    hasMore: page * limit < total,
  });
};

exports.getPublishedBookById = async (req, res) => {
  const book = await Book.findOne({
    _id: req.params.id,
    status: true,
    isPublished: true,
  });
  res.json(book);
};

exports.getBookById = async (req, res) => {
  const book = await Book.findOne({
    _id: req.params.id,
    status: true,
  });
  res.json(book);
};

exports.getBookPagesByBookIdAndPage = async (req, res) => {
  const { id } = req.params;
  const { page } = req.query;
  const [bookPage, totalPages] = await Promise.all([
    BookPage.findOne({
      bookId: id,
      pageNumber: page,
      status: true,
    }),
    BookPage.countDocuments({
      bookId: id,
      status: true,
    }),
  ]);
  res.json({ bookPage, totalPages });
};

exports.getBookPagesByBookId = async (req, res) => {
  const bookId = req.params.id;
  const bookPages = await BookPage.find({ bookId, status: true })
    .populate("createdBy", "name")
    .populate("updatedBy", "name");
  res.json(bookPages);
};

exports.createBook = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { fields, files } = await parseForm(req);

    const file = Object.keys(files).length > 0 ? files.file[0] : null;
    const { title, author, description, createdBy, pages } =
      normalizeFields(fields);
    if (!title) {
      return res.status(400).json({
        message: "Judul wajib diisi",
      });
    }

    const coverUrl = file
      ? await uploadImageWebp(file, "covers")
      : "https://placehold.co/300x450";

    const book = await Book.create(
      [
        {
          title,
          author,
          description,
          coverUrl,
          createdBy,
        },
      ],
      { session },
    );

    const bookPages = JSON.parse(pages);
    if (bookPages?.length) {
      const pageDocs = bookPages.map(({ pageNumber, content }) => ({
        bookId: book[0]._id,
        pageNumber,
        content,
        createdBy,
      }));

      await BookPage.insertMany(pageDocs, { session });
    }

    await session.commitTransaction();
    session.endSession();
    res.status(201).json({
      message: "Berhasil menambahkan buku baru",
      book,
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    res.status(500).json({ message: translateError(error) });
  }
};

exports.updateBook = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { fields, files } = await parseForm(req);
    const bookId = req.params.id;
    const file = Object.keys(files).length > 0 ? files.file[0] : null;
    const { title, author, description, coverUrl, updatedBy, pages } =
      normalizeFields(fields);

    if (!title) {
      return res.status(400).json({
        message: "Judul wajib diisi",
      });
    }

    let newCoverUrl = coverUrl ? coverUrl : "https://placehold.co/300x450";
    if (file) {
      newCoverUrl = await uploadImageWebp(file, "covers");
    }

    const book = await Book.findByIdAndUpdate(
      bookId,
      {
        title,
        author,
        description,
        coverUrl: newCoverUrl,
        updatedBy,
      },
      { session },
    );

    const existingPages = await BookPage.find({ bookId, status: true }, null, {
      session,
    });

    const bookPages = JSON.parse(pages);
    const incomingIds = bookPages
      .filter((bookPage) => bookPage._id)
      .map((bookPage) => bookPage._id.toString());

    const deletedPages = existingPages.filter(
      (page) => !incomingIds.includes(page._id.toString()),
    );

    if (deletedPages.length > 0) {
      await BookPage.updateMany(
        { _id: { $in: deletedPages.map((page) => page._id) } },
        {
          status: false,
          updatedBy,
        },
        { session },
      );
    }

    for (const bookPage of bookPages) {
      if (bookPage.bookId) {
        await BookPage.findOneAndUpdate(
          { _id: bookPage._id, status: true },
          {
            pageNumber: bookPage.pageNumber,
            content: bookPage.content,
            updatedBy,
          },
          { session },
        );
      }
    }

    const newPages = bookPages.filter((bookPage) => !bookPage.bookId);

    if (newPages.length > 0) {
      const insertData = newPages.map((page) => ({
        bookId,
        pageNumber: page.pageNumber,
        content: page.content,
        createdBy: updatedBy,
      }));

      await BookPage.insertMany(insertData, { session });
    }

    await session.commitTransaction();
    session.endSession();
    res.status(200).json({
      message: "Berhasil memperbarui data buku",
      book,
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    res.status(500).json({ message: translateError(error) });
  }
};

exports.publishBook = async (req, res) => {
  try {
    const { isPublished, updatedBy } = req.body;

    const book = await Book.findByIdAndUpdate(req.params.id, {
      isPublished,
      updatedBy,
    });

    res.status(200).json({
      message: "Berhasil memperbaharui status publikasi buku",
      book,
    });
  } catch (error) {
    res.status(500).json({ message: translateError(error) });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const { updatedBy } = req.body;
    const bookId = req.params.id;

    const book = await Book.findByIdAndUpdate(bookId, {
      status: false,
      updatedBy,
    });
    const bookPages = await BookPage.updateMany(
      { bookId },
      { status: false, updatedBy },
    );

    res.status(200).json({
      message: "Berhasil menghapus data buku",
      book,
    });
  } catch (error) {
    res.status(500).json({ message: translateError(error) });
  }
};
