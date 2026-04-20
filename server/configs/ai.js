import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY || process.env.OPENROUTER_API_KEY;
const baseURL =
  process.env.OPENAI_BASE_URL ||
  process.env.OPENROUTER_BASE_URL ||
  (apiKey?.startsWith("sk-or-v1-")
    ? "https://openrouter.ai/api/v1"
    : undefined);

if (!apiKey) {
  throw new Error(
    "Missing AI API key. Set OPENAI_API_KEY or OPENROUTER_API_KEY in server/.env"
  );
}

const ai = new OpenAI({
  apiKey,
  baseURL,
});

export default ai;
