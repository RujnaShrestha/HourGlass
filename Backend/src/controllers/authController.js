import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import { validateRegister, validateLogin } from "../utils/validator.js";
import {signToken,COOKIE_NAME,cookieOptions,clearCookieOptions,} from "../utils/token.js";
import { createUser, findByUsername, findByEmail, findById } from "../models/userModel.js";


export async function register(req, res) {
  const error = validateRegister(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const username = req.body.username.trim();
  const email = req.body.email.trim().toLowerCase();

  if (await findByUsername(username)) {
    throw new AppError("Username already taken", 409);
  }
  if (await findByEmail(email)) {
    throw new AppError("Email already registered", 409);
  }

  const passwordHash = await bcrypt.hash(req.body.password, 10);
  const user = await createUser(username, email, passwordHash);

  res.status(201).json({ message: "Registered successfully", user });
}

export async function login(req, res) {
  const error = validateLogin(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const user = await findByUsername(req.body.username.trim());
  const passwordMatches = user
    ? await bcrypt.compare(req.body.password, user.password_hash)
    : false;

  
  if (!user || !passwordMatches) {
    throw new AppError("Invalid username or password", 401);
  }

  const token = signToken(user.id);
  res.cookie(COOKIE_NAME, token, cookieOptions);
  res.json({
    message: "Logged in successfully",
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
      avatar_path: user.avatar_path,
      created_at: user.created_at,
    },
  });
}

export function logout(req, res) {
  res.clearCookie(COOKIE_NAME, clearCookieOptions);
  res.json({ message: "Successfully logged out" });
}
export async function me(req, res) {
  const user = await findById(req.userId);
  if (!user) {
    throw new AppError("User no longer exists", 401);
  }
  res.json({ user });
}
