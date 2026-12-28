export const DEFAULT_CHAT_MODEL: string = "chat-model";

export type ChatModel = {
  id: string;
  name: string;
  description: string;
};

export const chatModels: ChatModel[] = [
  {
    id: "chat-model",
    name: "Medhamind Compassion",
    description:
      "Fast, empathetic conversational counseling, emotional validation & grounding support",
  },
  {
    id: "chat-model-reasoning",
    name: "Medhamind Deep Reflection",
    description:
      "Deep chain-of-thought analysis for complex emotional dilemmas, CBT restructuring & personalized safety plans",
  },
];
