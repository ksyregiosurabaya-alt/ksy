const { Schema, model } = require("mongoose");

const BannerSchema = new Schema(
  {
    title: { type: String, required: true, maxlength: 150 },
    imageUrl: { type: String, required: true },
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: false },
    status: { type: Boolean, default: true },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = model("Banner", BannerSchema);
