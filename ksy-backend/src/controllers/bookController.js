const Book = require("../models/bookModel");
const BookPage = require("../models/bookPageModel");
const { normalizeFields } = require("../utils/normalizeFields");
const { uploadImageWebp } = require("../utils/uploadImageWebp");
const mongoose = require("mongoose");
const formidable = require("formidable").IncomingForm;

exports.createBook = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const form = new formidable();

    form.parse(req, async (error, fields, files) => {
      const file = Object.keys(files).length > 0 ? files.file[0] : null;
      const { title, author, description, createdBy, pages, totalPages } =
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
            totalPages: parseInt(totalPages),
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
    res.status(400).json({ message: error.message });
  }
};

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

exports.updateBook = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { book, pages, updatedBy } = req.body;

    await Book.findByIdAndUpdate(
      req.params.id,
      { ...book, updatedBy },
      { session }
    );

    if (Array.isArray(pages)) {
      for (const page of pages) {
        await BookPage.findOneAndUpdate(
          { _id: page.id, status: true },
          {
            pageNumber: page.pageNumber,
            content: page.content,
            updatedBy: updatedBy,
          },
          { session }
        );
      }
    }

    await session.commitTransaction();
    res.json({ message: "Buku berhasil diperbarui" });
  } catch (error) {
    await session.abortTransaction();
    res.status(500).json({ message: err.message });
  } finally {
    session.endSession();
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

    const book = await Book.findByIdAndUpdate(req.params.id, {
      status: false,
      updatedBy,
    });
    const bookPages = await BookPage.updateMany(
      { bookId: req.params.id },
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
