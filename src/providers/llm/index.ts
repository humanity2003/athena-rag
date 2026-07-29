import { LLMProvider } from './llm-provider';
import { env } from '../../config/env';
import { MockLLMProvider } from './mock.provider';
import { OpenAIProvider } from './openai.provider';




export function createLLMProvider(): LLMProvider {

    switch (env.LLM_PROVIDER) {
        
        case 'mock':
            return new MockLLMProvider();
        case 'openai':
            return new OpenAIProvider();
        default:
            throw new Error(`Unsupported LLM provider: ${env.LLM_PROVIDER}`);
    }
}

// export function createLLMProvider() {
//     console.log("Factory loaded");
//     return {} as any;
// }

