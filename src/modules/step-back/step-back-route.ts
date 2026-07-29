import { Router } from "express";
import { StepBackController } from "./step-back.controller";

const router = Router();
const stepBackController = new StepBackController();

router.post("/", stepBackController.generate);

export default router;