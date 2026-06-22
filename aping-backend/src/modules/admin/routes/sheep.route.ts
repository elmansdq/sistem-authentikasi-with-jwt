import { Router } from "express";
import { authMiddleware } from "../../../middleware/auth.middleware";
import { adminMiddleware } from "../../../middleware/admin.middleware";
import { uploadImages } from "../../../middleware/upload.middleware";
import { getAllSheep, createSheep, updateSheep, deleteSheep } from "../controllers/sheep.controller";

const router = Router();

router.get("/", authMiddleware, adminMiddleware, getAllSheep);
router.post("/", authMiddleware, adminMiddleware, uploadImages.array("images", 4), createSheep);
router.put("/:id", authMiddleware, adminMiddleware, uploadImages.array("images", 4), updateSheep);
router.delete("/:id", authMiddleware, adminMiddleware, deleteSheep);

export default router;