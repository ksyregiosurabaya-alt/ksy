const { Schema, model } = require("mongoose");

const BookSchema = new Schema(
  {
    title: { type: String, required: true, maxlength: 200 },
    author: { type: String, maxlength: 150 },
    description: { type: String },
    coverUrl: { type: String },
    totalPages: { type: Number },
    isPublished: { type: Boolean, default: false },
    status: { type: Boolean, default: true },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = model("Book", BookSchema);
