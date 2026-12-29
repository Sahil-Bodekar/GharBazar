const router = require("express").Router();
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const auth = require("../middleware/auth");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// file memory me rakho, max 2 MB
const upload = multer({ limits: { fileSize: 2 * 1024 * 1024 } }).single(
  "image",
);

router.post("/", auth, (req, res) => {
  upload(req, res, (err) => {
    if (err)
      return res
        .status(400)
        .json({ message: "Image 2 MB se chhoti honi chahiye" });
    if (!req.file || !req.file.mimetype.startsWith("image/")) {
      return res.status(400).json({ message: "Sirf image file select karo" });
    }

    cloudinary.uploader
      .upload_stream({ folder: "gharbazar" }, (error, result) => {
        if (error) return res.status(500).json({ message: "Upload fail hua" });
        res.json({ url: result.secure_url });
      })
      .end(req.file.buffer);
  });
});

module.exports = router;
