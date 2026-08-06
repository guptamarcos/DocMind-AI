import User from "../models/user.schema.js";
import ExpressError from "../utils/ExpressError.js";

export async function updateProfile(userId, body) {
  const { username, bio } = body;
  const user = await User.findByIdAndUpdate(userId, { username, bio });

  if (!user) {
    throw new ExpressError(404, "User not found");
  }

  return {
    success: true,
    message: "Profile updated successfully",
  };
}

export async function updateProfileImage(userId, file) {
  const imageUrl = `/uploads/images/${file.filename}`;
  const user = await User.findByIdAndUpdate(userId, {
    profileImage: { url: imageUrl, filename: file.filename },
  });

  if (!user) {
    throw new ExpressError(404, "User not found");
  }

  return {
    success: true,
    message: "Profile Image updated successfully",
  };
}
