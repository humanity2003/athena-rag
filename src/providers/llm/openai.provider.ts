import { OpenAI } from "openai";
import { env } from "../../config/env";
import { GenerateTextRequest, LLMProvider } from "./llm-provider";


const client = new OpenAI({
    apiKey: env.OPENAI_API_KEY,
});

export class OpenAIProvider implements LLMProvider {
    async generate(request: GenerateTextRequest): Promise<string> {
        
        const response = await client.responses.create({
            model: env.OPENAI_MODEL,
            input: request.prompt,
        });

        return response.output_text.trim();
    }
}
