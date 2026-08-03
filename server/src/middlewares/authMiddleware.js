import jwt from "jsonwebtoken";

import ExpressError from "../utils/ExpressError.js";
import User from "../models/user.schema.js";

async function verifyAndCheckUserToken(req, res, next) {
  try {
    const { token } = req.signedCookies;
    if (!token) {
      throw new ExpressError(401, "Invalid token");
    }

    if (token === false) {
      throw new ExpressError(401, "Invalid or tampered token");
    }

    const { userId } = jwt.verify(token, process.env.TOKEN_SECRET);

    const user = await User.findById(userId);

    if (!user) {
      throw new ExpressError(404, "User not found");
    }

    req.user = user;
    return next();
  } catch (err) {
    console.log("Error in authMiddleware \n");
    next(err);
  }
}

export default verifyAndCheckUserToken;
