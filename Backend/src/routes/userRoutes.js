import { Router } from "express";
import { getUsers, addUser, editUser, deleteUser } from "../controllers/userController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
const router = Router();


router.use(protect, authorize("admin"));
router.get("/", getUsers);
router.post("/", addUser);
router.put("/:id", editUser);
router.delete("/:id", deleteUser);

export default router;
