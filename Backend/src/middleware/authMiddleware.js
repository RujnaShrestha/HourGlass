import { AppError } from "../utils/AppError.js";
import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { findById } from "../models/userModel.js";


export async function protect(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) {
    throw new AppError("Not logged in", 401);
  }

  let payload;
  try {
    payload = verifyToken(token);
  } catch {
    throw new AppError("Session expired, please log in again", 401);
  }

  const user = await findById(payload.id);
  if (!user) {
    throw new AppError("User no longer exists", 401);
  }

  req.user = user;
  next();
}
