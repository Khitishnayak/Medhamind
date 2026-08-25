import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createGroq } from "@ai-sdk/groq";
import { createOpenAI } from "@ai-sdk/openai";
import { customProvider } from "ai";
import { isTestEnvironment } from "../constants";
import {
  artifactModel,
  chatModel,
  reasoningModel,
  titleModel,
} from "./models.mock";

function getLanguageModels(): Record<string, any> {
  const geminiKey =
    process.env.GOOGLE_GENERATIVE_AI_API_KEY || process.env.GEMINI_API_KEY;
  const groqKey = process.env.GROQ_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;

  // 1. Google Gemini (Google AI Studio - valid key starts with AIza)
  if (geminiKey && geminiKey.startsWith("AIza")) {
    try {
      const google = createGoogleGenerativeAI({ apiKey: geminiKey });
      return {
        "chat-model": google("gemini-1.5-flash"),
        "chat-model-reasoning": google("gemini-1.5-pro"),
        "title-model": google("gemini-1.5-flash"),
        "artifact-model": google("gemini-1.5-flash"),
      };
    } catch (_err) {
      // Fall through to mock
    }
  }

  // 2. Groq (Free fast Llama 3.3)
  if (groqKey && groqKey.startsWith("gsk_")) {
    try {
      const groq = createGroq({ apiKey: groqKey });
      return {
        "chat-model": groq("llama-3.3-70b-versatile"),
        "chat-model-reasoning": groq("deepseek-r1-distill-llama-70b"),
        "title-model": groq("llama-3.1-8b-instant"),
        "artifact-model": groq("llama-3.3-70b-versatile"),
      };
    } catch (_err) {
      // Fall through to mock
    }
  }

  // 3. OpenAI
  if (openaiKey && openaiKey.startsWith("sk-")) {
    try {
      const openai = createOpenAI({ apiKey: openaiKey });
      return {
        "chat-model": openai("gpt-4o-mini"),
        "chat-model-reasoning": openai("gpt-4o"),
        "title-model": openai("gpt-4o-mini"),
        "artifact-model": openai("gpt-4o-mini"),
      };
    } catch (_err) {
      // Fall through to mock
    }
  }

  // 4. Default Medhamind Clinical AI Engine (Runs locally offline with zero API key dependencies)
  return {
    "chat-model": chatModel,
    "chat-model-reasoning": reasoningModel,
    "title-model": titleModel,
    "artifact-model": artifactModel,
  };
}

export const myProvider = isTestEnvironment
  ? customProvider({
      languageModels: {
        "chat-model": chatModel as any,
        "chat-model-reasoning": reasoningModel as any,
        "title-model": titleModel as any,
        "artifact-model": artifactModel as any,
      },
    })
  : customProvider({
      languageModels: getLanguageModels() as any,
    });
