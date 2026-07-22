import { Request, Response } from 'express';
import { HealthService } from '../services/health.service';

export class HealthController {
    private healthService = new HealthService();

    getHealth = (_req: Request, res: Response): void => {
        const health = this.healthService.getHealth();
        res.status(200).json(health);
    };
}