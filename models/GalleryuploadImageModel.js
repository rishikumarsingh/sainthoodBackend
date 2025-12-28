const mongoose = require("mongoose");

const GalleryUploadImageSchema = new mongoose.Schema(
  {
    originalName: { type: String, required: true },
    fileName: { type: String, required: true, unique: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    url: { type: String, required: true },
    uploadedAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

module.exports = mongoose.model(
  "GalleryUploadImage",
  GalleryUploadImageSchema
);
