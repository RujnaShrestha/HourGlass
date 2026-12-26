import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { uploadAvatar } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import { updateAvatar, deleteAvatar } from "../controllers/profileController.js";
import { updateUsername } from "../controllers/profileController.js"; 
 
const router = Router();
router.use(protect);
router.put("/avatar", uploadAvatar, checkFileSignature, updateAvatar);
router.delete("/avatar", deleteAvatar);
router.put("/username", updateUsername);
export default router;