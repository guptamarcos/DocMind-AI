import express from "express";

import wrapAsync from "../utils/wrapAsync.js";
import { uploadPdf, getUserPdfs,toggleStarred,getStarredPdf,recentPdfs} from "../controllers/pdf.controllers.js";
import upload from "../middlewares/uploadPdf.js";
import verifyAndCheckUserToken from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/",verifyAndCheckUserToken,wrapAsync(getUserPdfs))
router.get("/star", verifyAndCheckUserToken,wrapAsync(getStarredPdf));
router.get("/recent",verifyAndCheckUserToken,wrapAsync(recentPdfs));
router.post("/upload", verifyAndCheckUserToken, upload.single("pdf") , wrapAsync(uploadPdf));
router.patch("/:pdfId/star", verifyAndCheckUserToken, wrapAsync(toggleStarred))



export default router;