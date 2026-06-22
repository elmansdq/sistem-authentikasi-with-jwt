import { Router } from "express";
import sheepRoutes from "./sheep.route";

const router = Router();

router.use("/sheep", sheepRoutes);

export default router;