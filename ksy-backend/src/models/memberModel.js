const { Schema, model } = require("mongoose");

const MemberSchema = new Schema(
  {
    name: { type: String, required: true, maxlength: 100 },
    email: { type: String, required: true, maxlength: 150 },
    password: { type: String, required: true },
    placeOfBirth: { type: String, maxlength: 100 },
    dateOfBirth: { type: String },
    address: { type: String, maxlength: 255 },
    phoneNumber: { type: String, maxlength: 20 },
    joinDate: { type: String, required: true },
    memberStatus: {
      type: String,
      enum: ["inaugurated", "notInaugurated"],
      required: true,
    },
    positions: [{ type: String, maxlength: 100 }],
    areas: [{ type: String, maxlength: 100 }],
    status: { type: Boolean, default: true },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

MemberSchema.index(
  { email: 1 },
  { unique: true, partialFilterExpression: { status: true } },
);

module.exports = model("Member", MemberSchema);
