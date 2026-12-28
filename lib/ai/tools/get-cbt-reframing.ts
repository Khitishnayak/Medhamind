import { tool } from "ai";
import { z } from "zod";
import { CBT_COGNITIVE_DISTORTIONS } from "../knowledge-base";

export const getCbtThoughtReframing = tool({
  description:
    "Analyze a user's distressing automatic thought to identify cognitive distortions (e.g. Catastrophizing, All-or-Nothing thinking, Mind Reading, Emotional Reasoning, Overgeneralization) and provide an evidence-based Cognitive Behavioral Therapy (CBT) reframing guide.",
  inputSchema: z.object({
    automaticThought: z
      .string()
      .describe(
        "The distressing automatic negative thought expressed by the user"
      ),
    situation: z
      .string()
      .optional()
      .describe("The context or situation that triggered this thought"),
    identifiedDistortion: z
      .string()
      .optional()
      .describe("Name of the cognitive distortion, if detected"),
  }),
  execute: ({ automaticThought, situation, identifiedDistortion }) => {
    let matchedDistortion = CBT_COGNITIVE_DISTORTIONS.find((d) =>
      identifiedDistortion
        ? d.name.toLowerCase().includes(identifiedDistortion.toLowerCase())
        : false
    );

    if (!matchedDistortion) {
      // Find closest distortion by keyword analysis in thought
      const lowerThought = automaticThought.toLowerCase();
      if (lowerThought.includes("always") || lowerThought.includes("never")) {
        matchedDistortion = CBT_COGNITIVE_DISTORTIONS.find((d) =>
          d.name.includes("Overgeneralization")
        );
      } else if (
        lowerThought.includes("worst") ||
        lowerThought.includes("ruined") ||
        lowerThought.includes("disaster")
      ) {
        matchedDistortion = CBT_COGNITIVE_DISTORTIONS.find((d) =>
          d.name.includes("Catastrophizing")
        );
      } else if (
        lowerThought.includes("should") ||
        lowerThought.includes("must")
      ) {
        matchedDistortion = CBT_COGNITIVE_DISTORTIONS.find((d) =>
          d.name.includes("Should")
        );
      } else if (
        lowerThought.includes("they think") ||
        lowerThought.includes("hates me")
      ) {
        matchedDistortion = CBT_COGNITIVE_DISTORTIONS.find((d) =>
          d.name.includes("Mind Reading")
        );
      } else {
        matchedDistortion = CBT_COGNITIVE_DISTORTIONS[0];
      }
    }

    return {
      situation: situation ?? "Current life situation",
      automaticThought,
      distortion: matchedDistortion?.name ?? "Catastrophizing",
      distortionExplanation: matchedDistortion?.description ?? "",
      reframePrompt:
        matchedDistortion?.reframePrompt ??
        "What is a more balanced and compassionate perspective?",
      distortionsList: CBT_COGNITIVE_DISTORTIONS.map((d) => ({
        name: d.name,
        description: d.description,
      })),
    };
  },
});
