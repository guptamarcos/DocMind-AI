import * as userService from "../services/user.services.js";

async function getUser(req, res) {
  return res.status(200).json({
    success: true,
    data: req.user,
  });
}

async function updateProfile(req, res) {
  const userId = req.user._id;
  const result = await userService.updateProfile(userId, req.body);
  return res.status(200).json(result);
}

async function updateProfileImage(req, res) {
  const userId = req.user._id;
  const file = req.file;
  const result = await userService.updateProfileImage(userId, file);
  return res.status(200).json(result);
}

export { getUser, updateProfile, updateProfileImage };
