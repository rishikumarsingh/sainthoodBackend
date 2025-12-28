// require('dotenv').config();
const BannerUploadImage = require("../models/BanneruploadImageModel");
const GalleryUploadImage = require("../models/GalleryuploadImageModel");

module.exports = {

    // ✅ Get all banner images
    async getAllBannerImages(req, res) {
        try {
            const images = await BannerUploadImage.find().sort({ uploadedAt: -1 });
            return res.status(200).json({
                status: true,
                message: "All banner images fetched successfully",
                images,
            });
        } catch (error) {
            console.error("Fetch Error:", error);
            return res.status(500).json({
                status: false,
                message: "❌ Fetch error",
                error: error.message,
            });
        }
    },

    // ✅ Get all gallery images
    async getAllGalleryImages(req, res) {
        try {
            const images = await GalleryUploadImage.find().sort({ uploadedAt: -1 });
            return res.status(200).json({
                status: true,
                message: "All gallery images fetched successfully",
                images,
            });
        } catch (error) {
            console.error("Fetch Error:", error);
            return res.status(500).json({
                status: false,
                message: "❌ Fetch error",
                error: error.message,
            });
        }
    },
};
