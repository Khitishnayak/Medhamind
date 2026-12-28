import { tool } from "ai";
import { z } from "zod";
import { GROUNDING_EXERCISES } from "../knowledge-base";

export const startGroundingExercise = tool({
  description:
    "Launch an evidence-based grounding or somatic relaxation exercise (e.g. 4-7-8 Breathing, Box Breathing, 5-4-3-2-1 Sensory Grounding, TIPP cold splash, Self-Compassion Break). Use this when the user is experiencing panic, overwhelming anxiety, rapid heartbeat, racing thoughts, or emotional flooding.",
  inputSchema: z.object({
    exerciseType: z
      .enum([
        "breathing-4-7-8",
        "box-breathing",
        "sensory-5-4-3-2-1",
        "tipp-temperature",
        "self-compassion-break",
      ])
      .describe("The specific grounding exercise to guide the user through"),
    userContext: z
      .string()
      .optional()
      .describe(
        "Optional note on what the user is currently feeling or experiencing"
      ),
  }),
  execute: ({ exerciseType, userContext }) => {
    const exercise =
      GROUNDING_EXERCISES.find((e) => e.id === exerciseType) ??
      GROUNDING_EXERCISES[0];

    return {
      exerciseId: exercise.id,
      title: exercise.title,
      category: exercise.category,
      durationMinutes: exercise.durationMinutes,
      description: exercise.description,
      steps: exercise.steps,
      benefits: exercise.benefits,
      userContext:
        userContext ?? "Anxiety reduction & nervous system regulation",
    };
  },
});
