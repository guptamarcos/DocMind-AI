import express from "express";

import wrapAsync from "../utils/wrapAsync.js";
import { createChat,getChatMessages } from "../controllers/chat.controllers.js";
import verifyAndCheckUserToken from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/:chatId/messages", verifyAndCheckUserToken,wrapAsync(getChatMessages));
router.post("/", verifyAndCheckUserToken, wrapAsync(createChat));



export default router;