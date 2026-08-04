import express from "express";

import wrapAsync from "../utils/wrapAsync.js";
import { uploadPdf } from "../controllers/pdf.controllers.js";
import upload from "../config/multer.config.js";
import verifyAndCheckUserToken from "../middlewares/authMiddleware.js";

const router = express.Router();


router.post("/upload", verifyAndCheckUserToken, upload.single("pdf") , wrapAsync(uploadPdf))


export default router;