import { GenerateTextRequest, LLMProvider } from "./llm-provider";

export class MockLLMProvider implements LLMProvider {
    async generate(request: GenerateTextRequest): Promise<string> {
        return "How do JavaScript runtimes manage asynchronous execution and concurrency?";
    }
}