import { Router } from "express";
import HealthRoutes from "./health.routes";

const router = Router();

router.use("/health", HealthRoutes);

export default router;

