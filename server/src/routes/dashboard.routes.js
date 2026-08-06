import express from "express";

import wrapAsync from "../utils/wrapAsync.js";
import { getDashboardInfo } from "../controllers/dashboard.controller.js";
import verifyAndCheckUserToken from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/",verifyAndCheckUserToken,wrapAsync(getDashboardInfo));




export default router;