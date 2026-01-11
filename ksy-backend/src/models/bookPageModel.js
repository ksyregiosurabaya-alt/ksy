const { Schema, model } = require("mongoose");

const BookPageSchema = new Schema(
  {
    bookId: { type: Schema.Types.ObjectId, ref: "Book", required: true },
    pageNumber: { type: Number, required: true },
    content: { type: String, required: true },
    status: { type: Boolean, default: true },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

BookPageSchema.index(
  { bookId: 1, pageNumber: 1 },
  {
    unique: true,
    partialFilterExpression: { status: true },
  }
);

module.exports = model("BookPage", BookPageSchema);
