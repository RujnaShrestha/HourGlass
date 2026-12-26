import { AppError } from "../utils/AppError.js";
import { validateTitle } from "../utils/validator.js";
import * as Title from "../models/titleModel.js";

export async function listTitles(req, res) {
  res.json(await Title.findAll(req.user.id));
}
export async function createTitle(req, res) {
  const error = validateTitle(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const title = await Title.create(req.user.id, req.body.name.trim());
  res.status(201).json(title);
}
export async function deleteTitle(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid title id", 400);
  }
  const title = await Title.remove(req.user.id, id);
  if (!title) {
    throw new AppError("Title not found", 404);
  }
  res.json({ message: "Title deleted" });
}
