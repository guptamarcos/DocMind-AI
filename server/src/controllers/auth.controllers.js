import * as authService from "../services/auth.services.js";

const cookieOptions = {
  httpOnly: true,
  maxAge: 24*60*60*1000,
  signed: true,
  secure: process.env.PRODUCTION_ENV === "production",
  samesite: process.env.PRODUCTION_ENV === "production"? "none": "lax",
}

const clearCookieOptions = {
  httpOnly: true,
  signed: true,
  secure: process.env.PRODUCTION_ENV === "production",
  samesite: process.env.PRODUCTION_ENV === "production"? "none": "lax",
}

async function getUser(req, res) {
  return {
    success: true,
    data: req.user
  };
}

async function register(req, res) {
  const result = await authService.register(req.body);
  const { success, message } = result;

  return res.status(201).json({
    success,
    message,
  });
}

async function login(req, res) {
  const result = await authService.login(req.body);
  const { token, success, message } = result;
  
  res.cookie("token",token,cookieOptions)
  return res.status(200).json({
    success,
    message,
  });
}

async function logout(req, res) {
  res.clearCookie("token",clearCookieOptions);
  return res.status(200).json({
    success: true,
    message: "User logout successfully"
  })
}

export { getUser, register, login, logout };
