const Book = require("../models/bookModel");
const BookPage = require("../models/bookPageModel");

module.exports = async () => {
  await Book.deleteMany();
  await BookPage.deleteMany();

  const book = await Book.create({
    title: "Buku Renungan Harian",
    author: "Komunitas Sahabat Yesus",
    description: "Kumpulan renungan harian.",
    coverUrl: "https://placehold.co/300x450",
    totalPages: 100,
    isPublished: true,
    status: true,
    createdBy: null,
    updatedBy: null,
  });

  await BookPage.create({
    bookId: book._id,
    pageNumber: 1,
    content: "<p>Ini adalah isi halaman pertama buku.</p>",
    status: true,
    createdBy: null,
    updatedBy: null,
  });

  console.log("✅ Book & Book Page seeded");
};
