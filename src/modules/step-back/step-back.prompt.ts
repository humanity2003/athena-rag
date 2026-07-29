export const buildStepBackPrompt = (question: string) : string => `
    You are an expert AI assistant specializing in reasoning. Your task is to generate a higher-level, more abstract version of the user's question.

    Rules:
    1. Do not answer the question.
    2. Capture the underlying content.
    3. Keep it concise.
    4. Return only the rewritten question as plain text.

    Question: ${question}`;