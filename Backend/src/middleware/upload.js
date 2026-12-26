import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import multer from "multer";
import { AppError } from "../utils/AppError.js";
import { UPLOAD_ROOT } from "../config/paths.js";

const IMAGE_TYPES = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" };
const directory = path.join(UPLOAD_ROOT, "avatars");
fs.mkdirSync(directory, { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: directory,
    filename: (req, file, cb) => cb(null, crypto.randomUUID() + IMAGE_TYPES[file.mimetype]),
  }),
  limits: { fileSize: 2 * 1024 * 1024, files: 1 }, 
  fileFilter: (req, file, cb) => {
    if (!IMAGE_TYPES[file.mimetype]) return cb(new AppError("File type not allowed", 400));
    cb(null, true);
  },
});

export const uploadAvatar = upload.single("avatar");