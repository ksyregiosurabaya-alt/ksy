const { Schema, model } = require("mongoose");

const ContentSchema = new Schema(
  {
    type: {
      type: String,
      enum: ["article", "news", "reflection"],
      required: true,
    },
    title: { type: String, required: true, maxlength: 200 },
    author: { type: String, maxlength: 150 },
    content: { type: String, required: true },
    coverUrl: { type: String },
    isPublished: { type: Boolean, default: false },
    status: { type: Boolean, default: true },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

ContentSchema.index({ type: 1, isPublished: 1 });

module.exports = model("Content", ContentSchema);
