import { Request, Response } from "express";
import { StepBackService } from "./step-back.service";
import { createLLMProvider } from "../../providers/llm/index";

const llmProvider = createLLMProvider();
const stepBackService = new StepBackService(llmProvider);

export class StepBackController {
    // private provider = llmProvider;
    // private stepBackService = new StepBackService(this.provider);

    generate = async (req: Request, res: Response): Promise<void> => {
        const result = await stepBackService.generateStepBackQuestion({question: req.body.question});

        res.status(200).json(result);
    }
}