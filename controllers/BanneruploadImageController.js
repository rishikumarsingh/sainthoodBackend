require('dotenv').config();
const fs = require("fs");
const path = require("path");
const BannerUploadImage = require("../models/BanneruploadImageModel");

module.exports = {

    // ✅ Upload banner images with total limit check
    async uploadImage(req, res) {
        try {
            if (!req.files || req.files.length === 0) {
                return res.status(400).json({
                    status: false,
                    message: "No files uploaded",
                });
            }

            // Check if more than 5 files were uploaded
            if (req.files.length > 5) {
                return res.status(400).json({
                    status: false,
                    message: "❌ You can upload a maximum of 5 images at a time",
                });
            }

            // Check total number of images already in DB
            const totalImages = await BannerUploadImage.countDocuments();
            if (totalImages + req.files.length > 50) {
                return res.status(400).json({
                    status: false,
                    message: `❌ Cannot upload. Maximum allowed images is 50. Current count: ${totalImages}`,
                });
            }

            const baseUrl = process.env.BASE_URL || "http://localhost:5000";

            const filesInfo = req.files.map((file) => ({
                originalName: file.originalname,
                fileName: file.filename,
                mimeType: file.mimetype,
                size: file.size,
                url: `${baseUrl}/images/${file.filename}`, // ✅ Full URL
            }));

            const savedFiles = await BannerUploadImage.insertMany(filesInfo);

            return res.status(200).json({
                status: true,
                message: "Files uploaded successfully 🚀",
                files: savedFiles,
            });
        } catch (error) {
            console.error("Upload Error:", error);
            return res.status(500).json({
                status: false,
                message: "❌ Upload error",
                error: error.message,
            });
        }
    },

    // ✅ Delete banner image by ID
    async deleteImage(req, res) {
        try {
            const { id } = req.params;

            // Find image in DB
            const image = await BannerUploadImage.findById(id);
            if (!image) {
                return res.status(404).json({
                    status: false,
                    message: "Image not found"
                });
            }

            // Delete file from server
            const filePath = path.join(__dirname, "../public/images", image.fileName);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }

            // Remove from DB
            await BannerUploadImage.findByIdAndDelete(id);

            return res.status(200).json({
                status: true,
                message: "Image deleted successfully 🗑️",
                deletedImageUrl: image.url // ✅ Returning full URL too
            });

        } catch (error) {
            console.error("Delete Error:", error);
            return res.status(500).json({
                status: false,
                message: "❌ Delete error",
                error: error.message,
            });
        }
    }
};
