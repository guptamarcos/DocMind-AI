import express from "express";

import {register,login,logout,getUser} from "../controllers/auth.controllers.js";
import wrapAsync from "../utils/wrapAsync.js";
import validate from "../middlewares/schemaMiddleware.js";
import { registerSchema,loginSchema } from "../validations/userSchema.validation.js";
import verifyAndCheckUserToken from "../middlewares/authMiddleware.js";

const router = express.Router();


router.get("/me",verifyAndCheckUserToken, wrapAsync(getUser));
router.post("/register",validate(registerSchema), wrapAsync(register));
router.post("/login",validate(loginSchema),wrapAsync(login));
router.post("/logout",verifyAndCheckUserToken,wrapAsync(logout));


export default router;