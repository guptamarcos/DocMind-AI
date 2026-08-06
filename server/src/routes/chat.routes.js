import express from "express";

import wrapAsync from "../utils/wrapAsync.js";
import { createChat,getChatMessages,getChats,toggleStar,getStarredChat,recentChats } from "../controllers/chat.controllers.js";
import verifyAndCheckUserToken from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", verifyAndCheckUserToken,wrapAsync(getChats));
router.get("/star", verifyAndCheckUserToken,wrapAsync(getStarredChat));
router.get("/recent",verifyAndCheckUserToken,wrapAsync(recentChats));
router.get("/:chatId/messages", verifyAndCheckUserToken,wrapAsync(getChatMessages));
router.post("/", verifyAndCheckUserToken, wrapAsync(createChat));
router.patch("/:chatId/star", verifyAndCheckUserToken, wrapAsync(toggleStar));



export default router;