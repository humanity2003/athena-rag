import { StepBackRequest, StepBackResponse } from "./step-back.types";
import { buildStepBackPrompt } from "./step-back.prompt";
import { createLLMProvider } from "../../providers/llm";
import { LLMProvider } from "../../providers/llm/llm-provider";


export class StepBackService {

    constructor(
        private readonly provider : LLMProvider
    ) {}

    async generateStepBackQuestion(
        request: StepBackRequest
    ): Promise<StepBackResponse> {

        const prompt = buildStepBackPrompt(request.question);
        const stepBackQuestion = await this.provider.generate({
            prompt,
        });

        return {
            originalQuestion: request.question,
            stepBackQuestion,
        };
    }
}