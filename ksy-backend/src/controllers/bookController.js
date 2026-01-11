const Book = require("../models/bookModel");
const BookPage = require("../models/bookPageModel");
const { normalizeFields } = require("../utils/normalizeFields");
const { uploadImageWebp } = require("../utils/uploadImageWebp");
const mongoose = require("mongoose");
const formidable = require("formidable").IncomingForm;

exports.getBooks = async (req, res) => {
  const books = await Book.find({ status: true })
    .populate("createdBy", "name")
    .populate("updatedBy", "name");
  res.json(books);
};

exports.getBookById = async (req, res) => {
  const book = await Book.findOne({
    _id: req.params.id,
    status: true,
  });
  res.json(book);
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
    const form = new formidable();

    form.parse(req, async (error, fields, files) => {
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
        { session }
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
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    if (error.codeName === "DuplicateKey" || error.code === 11000) {
      res.status(400).json({ message: "Halaman buku sudah digunakan" });
    } else {
      res.status(400).json({ message: error.message });
    }
  }
};

exports.updateBook = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const form = new formidable();

    form.parse(req, async (error, fields, files) => {
      const bookId = req.params.id;
      const file = Object.keys(files).length > 0 ? files.file[0] : null;
      const { title, author, description, coverUrl, updatedBy, pages } =
        normalizeFields(fields);
      if (!title) {
        return res.status(400).json({
          message: "Judul wajib diisi",
        });
      }

      let newCoverUrl = "https://placehold.co/300x450";
      if (coverUrl) {
        newCoverUrl = coverUrl;
      }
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
        { session }
      );

      const existingPages = await BookPage.find(
        { bookId, status: true },
        null,
        { session }
      );

      const bookPages = JSON.parse(pages);
      const incomingIds = bookPages
        .filter((bookPage) => bookPage._id)
        .map((bookPage) => bookPage._id.toString());

      const deletedPages = existingPages.filter(
        (page) => !incomingIds.includes(page._id.toString())
      );

      if (deletedPages.length > 0) {
        await BookPage.updateMany(
          { _id: { $in: deletedPages.map((page) => page._id) } },
          {
            status: false,
            updatedBy,
          },
          { session }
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
            { session }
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
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    if (error.codeName === "DuplicateKey" || error.code === 11000) {
      res.status(400).json({ message: "Halaman buku sudah digunakan" });
    } else {
      res.status(400).json({ message: error.message });
    }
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
      message: "Berhasil mengubah status publikasi buku",
      book,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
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
      { status: false, updatedBy }
    );

    res.status(200).json({
      message: "Berhasil menghapus data buku",
      book,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
