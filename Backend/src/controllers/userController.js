import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import { validateUser } from "../utils/validator.js";
import {
  createUser,
  findAllUsers,
  findByUsername,
  findByEmail,
  findById,
  updateUser,
  removeUser,
} from "../models/userModel.js";
import { removeUpload } from "../utils/files.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid user id", 400);
  }
  return id;
}


async function checkUnique(username, email, ignoreId = null) {
  const sameUsername = await findByUsername(username);
  if (sameUsername && sameUsername.id !== ignoreId) {
    throw new AppError("Username already taken", 409);
  }
  const sameEmail = await findByEmail(email);
  if (sameEmail && sameEmail.id !== ignoreId) {
    throw new AppError("Email already registered", 409);
  }
}

export async function getUsers(req, res) {
  const users = await findAllUsers();
  res.json(users);
}

export async function addUser(req, res) {
  const error = validateUser(req.body, { passwordRequired: true });
  if (error) {
    throw new AppError(error, 400);
  }

  const username = req.body.username.trim();
  const email = req.body.email.trim().toLowerCase();
  await checkUnique(username, email);

  const passwordHash = await bcrypt.hash(req.body.password, 10);
  const user = await createUser(username, email, passwordHash, req.body.role);
  res.status(201).json(user);
}

export async function editUser(req, res) {
  const id = parseId(req.params.id);
  const error = validateUser(req.body, { passwordRequired: false });
  if (error) {
    throw new AppError(error, 400);
  }
  if (!(await findById(id))) {
    throw new AppError("User not found", 404);
  }

  if (id === req.user.id && req.body.role !== req.user.role) {
    throw new AppError("You cannot change your own role", 400);
  }

  const username = req.body.username.trim();
  const email = req.body.email.trim().toLowerCase();
  await checkUnique(username, email, id);

  const passwordHash = req.body.password
    ? await bcrypt.hash(req.body.password, 10)
    : null;
  const user = await updateUser(id, username, email, req.body.role, passwordHash);
  res.json(user);
}

export async function deleteUser(req, res) {
  const id = parseId(req.params.id);
  if (id === req.user.id) {
    throw new AppError("You cannot delete your own account", 400);
  }
  const user = await removeUser(id);
  if (!user) {
    throw new AppError("User not found", 404);
  }
  await removeUpload(user.avatar_path);
  res.json({ message: "User deleted", user });
}
