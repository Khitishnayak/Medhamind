import { tool } from "ai";
import { z } from "zod";
import {
  GLOBAL_CRISIS_HOTLINES,
  queryMentalHealthKnowledge,
} from "../knowledge-base";

export const getEmergencyHotlines = tool({
  description:
    "Retrieve verified 24/7 mental health emergency hotlines, suicide prevention lifelines, and crisis text numbers for a specified country or region. Call this IMMEDIATELY if the user expresses suicidal thoughts, severe self-harm intent, extreme hopelessness, or acute crisis.",
  inputSchema: z.object({
    country: z
      .string()
      .optional()
      .describe(
        "Country or region name, e.g., 'United States', 'India', 'United Kingdom', 'Canada', 'Australia'"
      ),
    isEmergency: z
      .boolean()
      .optional()
      .describe(
        "Set to true if user is expressing acute distress or self-harm ideation"
      ),
  }),
  execute: ({ country, isEmergency = false }) => {
    let hotlines = GLOBAL_CRISIS_HOTLINES;

    if (country) {
      const results = queryMentalHealthKnowledge(country, "hotlines");
      if (results.hotlines && results.hotlines.length > 0) {
        hotlines = results.hotlines;
      }
    }

    return {
      isEmergency,
      country: country ?? "Global",
      hotlines,
      message:
        "Please remember that you are not alone and compassionate, free, confidential support is available right now 24/7.",
    };
  },
});
