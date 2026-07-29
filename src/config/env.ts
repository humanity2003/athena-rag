import dotenv from "dotenv";

dotenv.config();

export const env = {
    PORT: Number(process.env.PORT ?? 3000),
    OPENAI_API_KEY: process.env.OPENAI_API_KEY ?? "",
    OPENAI_MODEL: process.env.OPENAI_MODEL ?? "gpt-5",
    NODE_ENV: process.env.NODE_ENV ?? "development",
    LLM_PROVIDER: process.env.LLM_PROVIDER ?? "mock",
} as const;