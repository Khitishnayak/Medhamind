import type { LanguageModel } from "ai";

const createMentalHealthMockModel = (): LanguageModel => {
  return {
    specificationVersion: "v2",
    provider: "medhamind-local",
    modelId: "medhamind-compassion-local",
    defaultObjectGenerationMode: "tool",
    supportedUrls: [],
    supportsImageUrls: false,
    supportsStructuredOutputs: false,
    doGenerate: async () => ({
      rawCall: { rawPrompt: null, rawSettings: {} },
      finishReason: "stop",
      usage: { inputTokens: 20, outputTokens: 60, totalTokens: 80 },
      content: [
        {
          type: "text",
          text: "Namaste! I hear you, and whatever you are feeling is completely valid. Let's take a slow breath together.",
        },
      ],
      warnings: [],
    }),
    doStream: ({ prompt }: { prompt?: any }) => {
      // Find user message in prompt
      let lastUserText = "";
      if (Array.isArray(prompt)) {
        for (let i = prompt.length - 1; i >= 0; i--) {
          const p = prompt[i];
          if (p.role === "user") {
            if (typeof p.content === "string") {
              lastUserText = p.content;
            } else if (Array.isArray(p.content)) {
              for (const part of p.content) {
                if (part.type === "text") {
                  lastUserText += ` ${part.text}`;
                }
              }
            }
            break;
          }
        }
      }

      const lowerText = lastUserText.toLowerCase();

      let chunks: string[] = [
        "Namaste! 🙏\n\n",
        "I want you to know that you are in a safe, judgment-free space. ",
        "What you are experiencing is completely understandable, and you don't have to carry this alone.\n\n",
        "When emotions or stress feel overwhelming, taking a moment for gentle breathwork or unpacking our automatic thoughts can help restore calm.\n\n",
        "💡 *Tip:* To connect with real-time AI inference, add a free `GEMINI_API_KEY` (Google AI Studio) or `GROQ_API_KEY` in your `.env.local` file.\n\n",
        "How can I best support you in this moment?",
      ];

      if (
        lowerText.includes("breath") ||
        lowerText.includes("anxious") ||
        lowerText.includes("panic")
      ) {
        chunks = [
          "Namaste. Take a deep, gentle breath with me right now. 🌸\n\n",
          "Anxiety and panic can feel intensely uncomfortable in the body, but your body is safe, and this feeling will pass.\n\n",
          "Let's practice a grounding technique:\n",
          "1. **Sama Vritti / 4-7-8 Breathing:** Inhale calmly for 4 seconds, hold gently for 7, and exhale slowly for 8.\n",
          "2. **Bhramari Pranayama:** Inhale deeply, and as you exhale, create a soothing humming vibration in your throat.\n\n",
          "You can also use our interactive 3D breathing orb at the top of your chat anytime.",
        ];
      } else if (
        lowerText.includes("helpline") ||
        lowerText.includes("crisis") ||
        lowerText.includes("die") ||
        lowerText.includes("suicide") ||
        lowerText.includes("help")
      ) {
        chunks = [
          "🚨 **You are not alone, and help is available right now 24/7 across India:**\n\n",
          "• **Tele-MANAS (Govt. of India):** Dial **14416** or **1800-891-4416** (Free, 24/7 in 20+ languages)\n",
          "• **KIRAN Mental Health Helpline:** Dial **1800-599-0019** (24/7 Toll-Free)\n",
          "• **Vandrevala Foundation:** Call **+91 9999 666 555** (24/7 Free Counseling)\n",
          "• **AASRA:** Call **+91 98204 66726** (24/7)\n",
          "• **NIMHANS Helpline:** **080-46110007**\n\n",
          "Please reach out to one of these caring counselors or a trusted loved one. You matter, and support is waiting for you.",
        ];
      }

      return Promise.resolve({
        stream: new ReadableStream({
          start(controller) {
            let index = 0;
            const interval = setInterval(() => {
              if (index < chunks.length) {
                controller.enqueue({
                  type: "text-delta",
                  id: "medhamind-delta",
                  delta: chunks[index],
                });
                index++;
              } else {
                clearInterval(interval);
                controller.close();
              }
            }, 60);
          },
        }),
        rawCall: { rawPrompt: null, rawSettings: {} },
      });
    },
  } as unknown as LanguageModel;
};

export const chatModel = createMentalHealthMockModel();
export const reasoningModel = createMentalHealthMockModel();
export const titleModel = createMentalHealthMockModel();
export const artifactModel = createMentalHealthMockModel();
