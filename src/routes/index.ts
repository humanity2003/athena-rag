import { Router } from "express";
import HealthRoutes from "./health.routes";
import StepBackRoutes from "../modules/step-back/step-back-route";

const router = Router();

router.use("/health", HealthRoutes);
router.use("/query-understanding/step-back", StepBackRoutes);

export default router;

