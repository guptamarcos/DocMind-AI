import express from "express";

import { getUser, updateProfile,updateProfileImage } from "../controllers/user.controllers.js";
import wrapAsync from "../utils/wrapAsync.js";
import verifyAndCheckUserToken from "../middlewares/authMiddleware.js";
import { profileSchema } from "../validations/userSchema.validation.js";
import validate from "../middlewares/schemaMiddleware.js";
import uploadProfileImage from "../middlewares/uploadProfileImage.js";

const router = express.Router();

router.get("/me", verifyAndCheckUserToken, wrapAsync(getUser));
router.patch("/profile", verifyAndCheckUserToken,validate(profileSchema), wrapAsync(updateProfile));
router.patch("/profile-image",verifyAndCheckUserToken,uploadProfileImage.single("profileImage"),wrapAsync(updateProfileImage))

export default router;
