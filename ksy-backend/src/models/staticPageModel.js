const { Schema, model } = require("mongoose");

const StaticPageSchema = new Schema(
  {
    key: {
      type: String,
      enum: ["about", "contact"],
      required: true,
    },
    content: { type: String, required: true },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: { createdAt: false, updatedAt: true } }
);

module.exports = model("StaticPage", StaticPageSchema);
