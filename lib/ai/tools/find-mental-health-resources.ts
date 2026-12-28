import { tool } from "ai";
import { z } from "zod";
import {
  CONDITION_GUIDES,
  queryMentalHealthKnowledge,
} from "../knowledge-base";

export const findMentalHealthResources = tool({
  description:
    "Retrieve evidence-based mental health psychoeducation, clinical coping strategies, therapy finder directories, and support group information for conditions such as Anxiety, Panic, Depression, Burnout, and Grief.",
  inputSchema: z.object({
    topic: z
      .string()
      .describe(
        "The mental health topic or condition (e.g. 'anxiety', 'depression', 'burnout', 'grief', 'therapy')"
      ),
  }),
  execute: ({ topic }) => {
    const results = queryMentalHealthKnowledge(topic, "conditions");
    const matched =
      results.conditions && results.conditions.length > 0
        ? results.conditions[0]
        : CONDITION_GUIDES.anxiety;

    return {
      topic,
      condition: matched.condition,
      overview: matched.overview,
      commonSymptoms: matched.commonSymptoms,
      evidenceBasedStrategies: matched.evidenceBasedStrategies,
      supportivePhrases: matched.supportivePhrases,
      directories: [
        {
          name: "Psychology Today Therapist Directory",
          url: "https://www.psychologytoday.com/us/therapists",
          description:
            "Global directory to find licensed therapists, psychologists, and support groups filtered by insurance and specialty.",
        },
        {
          name: "Open Path Psychotherapy Collective",
          url: "https://openpathcollective.org",
          description:
            "Affordable, in-office and online psychotherapy between $30 and $70 per session.",
        },
        {
          name: "7 Cups of Tea (Free Online Peer Support)",
          url: "https://www.7cups.com",
          description:
            "Free 24/7 online chat with caring listeners and online therapy options.",
        },
        {
          name: "NAMI (National Alliance on Mental Illness)",
          url: "https://www.nami.org",
          description:
            "Educational programs, support groups, and mental health advocacy resources.",
        },
      ],
    };
  },
});
