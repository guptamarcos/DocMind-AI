import bcrypt from "bcrypt";

import User from "../models/user.schema.js";
import ExpressError from "../utils/ExpressError.js";
import generateAuthToken from "../utils/generateToken.js";


async function register(data) {
  const { username, email, password } = data;
  const ExistUser = await User.findOne({ email });

  if (ExistUser) {
    throw new ExpressError(409, "Email id already exist");
  }

  const registeredUser = await User.create({ username, email, password });

  const jwtToken = await generateAuthToken(registeredUser._id);

  return {
    token: jwtToken,
    success: true,
    message: "User registered successfully",
  };
}

async function login(data) {
  const { email, password } = data;

  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    throw new ExpressError(404, "User not found");
  }

  const checkPassword = await bcrypt.compare(password, user.password);
  if (!checkPassword) {
    throw new ExpressError(401, "Invalid Credentials");
  }

  const jwtToken = await generateAuthToken(user?._id);

  return {
    token: jwtToken,
    success: true,
    message: "User login successfully",
  };
}

export { register, login };
