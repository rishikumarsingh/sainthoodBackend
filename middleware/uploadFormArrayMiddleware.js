const multer = require("multer");
const path = require("path");

// configure storage for multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // save files inside /public/images
    cb(null, path.join(__dirname, "../public/images"));
  },
  filename: function (req, file, cb) {
    // unique filename: timestamp-originalname
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// filter only images
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed!"), false);
  }
};

// setup multer
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB per file
});

// export middleware for multiple files
// no max file count, controller will handle it
module.exports = upload.array("files");
