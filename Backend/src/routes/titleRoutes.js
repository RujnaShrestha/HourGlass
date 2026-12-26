import { Router } from "express";
import {
  listTitles,
  createTitle,
  deleteTitle,
} from "../controllers/titleController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = Router();
router.use(protect); // must be logged in
router.get("/", listTitles);
router.post("/", createTitle);
router.delete("/:id", deleteTitle);
export default router;
