import { AppError } from "../utils/AppError.js";
import { setAvatar } from "../models/userModel.js";
import { removeUpload } from "../utils/files.js";
import { findByUsername, updateUser } from "../models/userModel.js";

export async function updateAvatar(req, res) {
  if (!req.file) throw new AppError("Choose an image to upload", 400);
  const newPath = `avatars/${req.file.filename}`;
  const oldPath = req.user.avatar_path;
  try {
    const user = await setAvatar(req.user.id, newPath);
    await removeUpload(oldPath);
    res.json({ message: "Profile picture updated", user });
  } catch (error) {
    await removeUpload(newPath);
    throw error;
  }
}

export async function deleteAvatar(req, res) {
  const oldPath = req.user.avatar_path;
  const user = await setAvatar(req.user.id, null);
  await removeUpload(oldPath);
  res.json({ message: "Profile picture removed", user });
}

export async function updateUsername(req, res) {
  const username = String(req.body?.username ?? "").trim();
  if (!/^[A-Za-z0-9_]{3,30}$/.test(username)) {
    throw new AppError("Use 3 to 30 letters, numbers or underscores", 400);
  }
  const existing = await findByUsername(username);
  if (existing && existing.id !== req.user.id) {
    throw new AppError("Username already taken", 409);
  }
  
  const user = await updateUser(req.user.id, username, req.user.email, req.user.role);
  res.json({ user });
}