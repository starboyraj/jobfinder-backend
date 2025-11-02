import express from "express";
import multer from "multer";
import path from "path";

const router = express.Router();

// Storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // make sure this 'uploads' folder exists
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Route for uploading resume
router.post("/upload", upload.single("resume"), (req, res) => {
  res.json({ message: "Resume uploaded successfully!" });
});

export default router;

