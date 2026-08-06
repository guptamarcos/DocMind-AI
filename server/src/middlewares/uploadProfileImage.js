import multer from "multer";
import ExpressError from "../utils/ExpressError.js";

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "src/uploads/images");
  },

  filename(req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const fileFilter = (req, file, cb) => {
   if (!file.mimetype.startsWith("image/")) {
    return cb(new ExpressError(400, "Only image files are allowed"));
  }

  cb(null, true);
};

const uploadProfileImage = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, 
  },
  fileFilter,
});


export default uploadProfileImage;