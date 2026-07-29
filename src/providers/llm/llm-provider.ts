export interface GenerateTextRequest {
    prompt: string;
    model?: string;
    temperature?: number;
}

export interface LLMProvider {
    generate(request: GenerateTextRequest): Promise<string>
}