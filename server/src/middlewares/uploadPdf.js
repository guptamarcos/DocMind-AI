import multer from "multer";
import ExpressError from "../utils/ExpressError.js";

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "src/uploads/pdfs");
  },

  filename(req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype !== "application/pdf") {
    return cb(new ExpressError(400, "Only PDF files are allowed"));
  }

  cb(null, true);
};

const uploadPdf = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024, 
  },
  fileFilter,
});

export default uploadPdf;